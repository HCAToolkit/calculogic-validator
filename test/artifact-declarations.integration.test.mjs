import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { runValidatorRunner } from '../src/core/validator-runner.logic.mjs';
import { deriveExitCodeFromRunnerReport } from '../src/core/validator-exit-code.logic.mjs';
import { prepareTreeStructureAdvisorInputs } from '../tree/src/tree-structure-advisor.wiring.mjs';

// Artifact declarations end to end (calculogic-validator#225; proposal §9; suite contracts §6.6.1):
// the runner, both slices, Tree's top-level scan and the CLI over one fixture repository.
const packageRoot = path.resolve(new URL('..', import.meta.url).pathname);
const validateAllScript = path.join(packageRoot, 'scripts/validate-all.host.mjs');
const validateNamingScript = path.join(packageRoot, 'scripts/validate-naming.host.mjs');

const generated = (declaredPath) => ({ path: declaredPath, origin: 'generated' });
const DECLARATIONS = Object.freeze([
  generated('public/vendor-wasm'), // mixed children: `public/` also holds an authored file
  generated('dist'), // already walk-excluded by both slices; a top-level directory
  generated('src/linked.logic.mjs'), // a declared file symlink, contained and regular
  generated('src/linked-dir'), // a declared directory symlink, never followed
  generated('build/out'), // absent
]);

const write = (root, relativePath, content = 'export const value = 1;\n') => {
  const absolutePath = path.join(root, relativePath);
  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
  fs.writeFileSync(absolutePath, content);
};

const createFixtureRepository = () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'artifact-declarations-'));
  write(root, 'package.json', '{"name":"artifact-declarations-fixture","private":true}\n');
  write(root, 'src/alpha.logic.mjs');
  write(root, 'src/helpers/beta.logic.mjs');
  write(root, 'public/authored.logic.mjs');
  write(root, 'public/vendor-wasm/vision_wasm_internal.js');
  write(root, 'public/vendor-wasm/vision_wasm_nosimd_internal.js');
  write(root, 'dist/assets/index.js');
  write(root, 'dist-old/legacy.js');
  fs.symlinkSync('alpha.logic.mjs', path.join(root, 'src/linked.logic.mjs'), 'file');
  fs.symlinkSync('helpers', path.join(root, 'src/linked-dir'), 'dir');
  return root;
};

const withFixture = (run) => {
  const root = createFixtureRepository();
  try {
    return run(root);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
};

const config = (artifacts) => ({ version: '0.1', ...(artifacts === undefined ? {} : { artifacts }) });
const runRunner = (root, { artifacts, targets = [], scope = 'repo' } = {}) =>
  runValidatorRunner(root, { scope, targets, config: config(artifacts) });
const entry = (report, validatorId) => report.validators.find((validator) => validator.validatorId === validatorId);
const findingPaths = (validatorEntry) => validatorEntry.findings.map((finding) => finding.path);
const topLevelFindingPaths = (validatorEntry) =>
  validatorEntry.findings.filter((finding) => finding.code === 'TREE_UNEXPECTED_TOP_LEVEL_FOLDER').map((finding) => finding.path);

// The nondeterministic fields excluded from report comparison (proposal §9 item 1, as #128).
const stripNondeterministic = (report) => {
  const copy = structuredClone(report);
  delete copy.startedAt;
  delete copy.endedAt;
  delete copy.durationMs;
  if (copy.sourceSnapshot) {
    delete copy.sourceSnapshot.gitHeadSha;
    if (copy.sourceSnapshot.diagnostics) {
      delete copy.sourceSnapshot.diagnostics.isDirty;
      delete copy.sourceSnapshot.diagnostics.changedCount;
      delete copy.sourceSnapshot.diagnostics.untrackedCount;
    }
  }
  return copy;
};

test('without declarations the fixture shows the populations the declarations act on', () => withFixture((root) => {
  const report = runRunner(root);
  const naming = entry(report, 'naming');
  const tree = entry(report, 'tree-structure-advisor');
  assert.ok(findingPaths(naming).includes('public/vendor-wasm/vision_wasm_internal.js'));
  assert.ok(findingPaths(naming).includes('src/linked.logic.mjs'));
  assert.deepEqual(topLevelFindingPaths(tree).filter((name) => name.startsWith('dist')), ['dist', 'dist-old']);
  assert.equal(naming.meta?.artifactDeclarations, undefined);
  assert.equal(tree.meta?.artifactDeclarations, undefined);
}));

test('declarations leave declared paths out of both slices and report one record per declaration', () => withFixture((root) => {
  const before = runRunner(root);
  const after = runRunner(root, { artifacts: DECLARATIONS });
  const naming = entry(after, 'naming');
  const tree = entry(after, 'tree-structure-advisor');

  // Naming: the two generated files and the declared symlink are left out; nothing else changes.
  assert.equal(naming.totalFilesScanned, entry(before, 'naming').totalFilesScanned - 3);
  assert.deepEqual(
    findingPaths(entry(before, 'naming')).filter((findingPath) => !findingPaths(naming).includes(findingPath)),
    ['public/vendor-wasm/vision_wasm_internal.js', 'public/vendor-wasm/vision_wasm_nosimd_internal.js', 'src/linked.logic.mjs'],
  );
  assert.deepEqual(naming.meta.artifactDeclarations, [
    { path: 'build/out', origin: 'generated', evaluated: false, matchedPaths: 0 },
    { path: 'dist', origin: 'generated', evaluated: false, matchedPaths: 0 },
    { path: 'public/vendor-wasm', origin: 'generated', evaluated: false, matchedPaths: 2 },
    { path: 'src/linked-dir', origin: 'generated', evaluated: false, matchedPaths: 0 },
    { path: 'src/linked.logic.mjs', origin: 'generated', evaluated: false, matchedPaths: 1 },
  ]);

  // Tree: same paths left out of its selection; `dist` is omitted from the top-level scan only because
  // its own path is declared; the undeclared `dist-old` and the ancestor `public` are judged as before.
  assert.equal(tree.totalFilesScanned, entry(before, 'tree-structure-advisor').totalFilesScanned - 3);
  assert.deepEqual(topLevelFindingPaths(tree).filter((name) => name.startsWith('dist')), ['dist-old']);
  assert.deepEqual(
    topLevelFindingPaths(tree).includes('public'),
    topLevelFindingPaths(entry(before, 'tree-structure-advisor')).includes('public'),
  );
  assert.deepEqual(tree.meta.artifactDeclarations, [
    { path: 'build/out', origin: 'generated', evaluated: false, matchedPaths: 0 },
    { path: 'dist', origin: 'generated', evaluated: false, matchedPaths: 0, topLevelFolder: true },
    { path: 'public/vendor-wasm', origin: 'generated', evaluated: false, matchedPaths: 2 },
    { path: 'src/linked-dir', origin: 'generated', evaluated: false, matchedPaths: 0 },
    { path: 'src/linked.logic.mjs', origin: 'generated', evaluated: false, matchedPaths: 1 },
  ]);
}));

test('fixture declared-symlink and walk-excluded: scope exclusions are unchanged and kept apart', () => withFixture((root) => {
  const before = runRunner(root);
  const after = runRunner(root, { artifacts: DECLARATIONS });
  for (const validatorId of ['naming', 'tree-structure-advisor']) {
    assert.deepEqual(entry(after, validatorId).meta.scopeExclusions, entry(before, validatorId).meta.scopeExclusions);
  }
  // The directory symlink is excluded and recorded whether or not it is declared (Tree records every
  // excluded entry; Naming only entries that would have been candidates, so not this one).
  assert.deepEqual(entry(after, 'tree-structure-advisor').meta.scopeExclusions, [{ path: 'src/linked-dir', reason: 'directory-symlink' }]);
  // The symlink's target keeps its own, undeclared path.
  assert.ok(findingPaths(entry(after, 'naming')).includes('src/alpha.logic.mjs'));
}));

test('fixture mixed-children: Tree keeps the authored ancestor and drops only the declared folder', () => withFixture((root) => {
  const occurrencePaths = (artifactDeclarations) =>
    prepareTreeStructureAdvisorInputs(root, { scope: 'repo', artifactDeclarations }).structuralAddressSnapshot.occurrenceRecords
      .map((record) => record.path);
  const before = occurrencePaths(undefined);
  const after = occurrencePaths(DECLARATIONS);
  assert.ok(before.includes('public/vendor-wasm'));
  assert.ok(after.includes('public'));
  assert.ok(after.includes('public/authored.logic.mjs'));
  assert.ok(!after.some((occurrencePath) => occurrencePath === 'public/vendor-wasm' || occurrencePath.startsWith('public/vendor-wasm/')));
}));

test('fixture empty-declarations: `[]` gives the same report as no key, apart from configDigest', () => withFixture((root) => {
  const withoutKey = stripNondeterministic(runValidatorRunner(root, { scope: 'repo', config: config(), configDigest: 'a'.repeat(64) }));
  const withEmpty = stripNondeterministic(runValidatorRunner(root, { scope: 'repo', config: config([]), configDigest: 'a'.repeat(64) }));
  assert.deepEqual(withEmpty, withoutKey);
  assert.ok(!JSON.stringify(withEmpty).includes('artifactDeclarations'));
}));

test('fixture declaration-order: reversed declarations give an identical report', () => withFixture((root) => {
  const forward = stripNondeterministic(runRunner(root, { artifacts: DECLARATIONS }));
  const reverse = stripNondeterministic(runRunner(root, { artifacts: [...DECLARATIONS].reverse() }));
  assert.deepEqual(reverse, forward);
}));

test('fixture targets: a target containing a declared path keeps its authored files', () => withFixture((root) => {
  const report = runRunner(root, { artifacts: DECLARATIONS, targets: ['public'] });
  const naming = entry(report, 'naming');
  assert.deepEqual(findingPaths(naming), ['public/authored.logic.mjs']);
  assert.equal(naming.meta.artifactDeclarations.find((record) => record.path === 'public/vendor-wasm').matchedPaths, 2);
  assert.equal(naming.meta.artifactDeclarations.find((record) => record.path === 'src/linked.logic.mjs').matchedPaths, 0);
}));

test('fixture targets: overlapping targets select as before and declarations apply to that selection', () => withFixture((root) => {
  const single = runRunner(root, { artifacts: DECLARATIONS, targets: ['public'] });
  const overlapping = runRunner(root, { artifacts: DECLARATIONS, targets: ['public', 'public/vendor-wasm'] });
  assert.deepEqual(findingPaths(entry(overlapping, 'naming')), findingPaths(entry(single, 'naming')));
  assert.deepEqual(entry(overlapping, 'naming').meta.artifactDeclarations, entry(single, 'naming').meta.artifactDeclarations);
  assert.equal(entry(overlapping, 'tree-structure-advisor').totalFilesScanned, entry(single, 'tree-structure-advisor').totalFilesScanned);
}));

test('fixture fully-declared-target: Naming reports nothing while Tree still reports the top-level scan', () => withFixture((root) => {
  const report = runRunner(root, { artifacts: DECLARATIONS, targets: ['public/vendor-wasm'] });
  const naming = entry(report, 'naming');
  const tree = entry(report, 'tree-structure-advisor');
  assert.equal(naming.totalFilesScanned, 0);
  assert.deepEqual(naming.findings, []);
  assert.equal(naming.meta.artifactDeclarations.find((record) => record.path === 'public/vendor-wasm').matchedPaths, 2);
  assert.equal(tree.totalFilesScanned, 0);
  // The scan ignores targets: the undeclared `dist-old` is still reported, the declared `dist` is not.
  assert.ok(topLevelFindingPaths(tree).includes('dist-old'));
  assert.ok(!topLevelFindingPaths(tree).includes('dist'));
  assert.equal(tree.meta.artifactDeclarations.find((record) => record.path === 'dist').topLevelFolder, true);
  // Exit codes follow the existing policy for the complete report: info findings never fail a run.
  assert.equal(deriveExitCodeFromRunnerReport(report), 0);
}));

test('the top-level scan is marked only at scope `repo`, where it runs', () => withFixture((root) => {
  const report = runRunner(root, { artifacts: DECLARATIONS, scope: 'app' });
  const tree = entry(report, 'tree-structure-advisor');
  assert.deepEqual(topLevelFindingPaths(tree), []);
  assert.ok(tree.meta.artifactDeclarations.every((record) => record.topLevelFolder === undefined));
}));

const runCli = (script, root, args) =>
  spawnSync(process.execPath, ['--experimental-strip-types', script, ...args], {
    cwd: root,
    encoding: 'utf8',
    env: { ...process.env, npm_config_argv: '', npm_lifecycle_event: '' },
  });

test('CLI: validate-all and validate-naming report declarations; an invalid declaration stops the run', () => withFixture((root) => {
  // Configs live in a dot directory, which no walk collects, so they do not join the populations.
  write(root, '.fixture/validator.config.json', JSON.stringify(config(DECLARATIONS)));
  write(root, '.fixture/invalid.config.json', JSON.stringify(config([generated('dist'), generated('dist/assets')])));

  const all = runCli(validateAllScript, root, ['--scope=repo', '--target=public/vendor-wasm', '--config=.fixture/validator.config.json']);
  assert.equal(all.status, 0, all.stderr);
  const allReport = JSON.parse(all.stdout);
  assert.equal(entry(allReport, 'naming').totalFilesScanned, 0);
  assert.ok(topLevelFindingPaths(entry(allReport, 'tree-structure-advisor')).includes('dist-old'));

  const naming = runCli(validateNamingScript, root, ['--scope=repo', '--config=.fixture/validator.config.json']);
  assert.equal(naming.status, 0, naming.stderr);
  const namingReport = JSON.parse(naming.stdout);
  assert.deepEqual(
    namingReport.artifactDeclarations.map(({ path: declaredPath, matchedPaths }) => [declaredPath, matchedPaths]),
    [['build/out', 0], ['dist', 0], ['public/vendor-wasm', 2], ['src/linked-dir', 0], ['src/linked.logic.mjs', 1]],
  );
  assert.ok(!namingReport.findings.some((finding) => finding.path.startsWith('public/vendor-wasm/')));

  for (const script of [validateAllScript, validateNamingScript]) {
    const invalid = runCli(script, root, ['--scope=repo', '--config=.fixture/invalid.config.json']);
    assert.equal(invalid.status, 1);
    assert.equal(invalid.stdout, '');
    assert.match(invalid.stderr, /Invalid validator config: artifacts declarations overlap: "dist\/assets" lies under "dist"\./u);
  }
}));
