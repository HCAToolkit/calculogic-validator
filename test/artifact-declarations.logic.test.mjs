import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyArtifactDeclarations,
  compareArtifactPaths,
  findArtifactDeclarationsProblem,
  isPathDeclaredNotEvaluated,
  normalizeArtifactDeclarations,
} from '../src/core/artifact-declarations.logic.mjs';
import { ARTIFACT_ORIGINS } from '../src/core/artifact-declarations.contracts.mjs';
import { NAMING_EVALUATED_ARTIFACT_ORIGINS } from '../naming/src/naming-artifact-applicability.knowledge.mjs';
import { TREE_EVALUATED_ARTIFACT_ORIGINS } from '../tree/src/tree-artifact-applicability.knowledge.mjs';

// Suite-core artifact declarations (calculogic-validator#225; validator config spec §11; suite §6.6.1).
const generated = (declaredPath) => ({ path: declaredPath, origin: 'generated' });
const SLICE_POLICY = Object.freeze([]);
// Test-only applicability policy that evaluates `generated` (proposal §9 item 3).
const EVALUATES_GENERATED = Object.freeze(['generated']);

test('origin vocabulary is exactly `generated`, and neither slice evaluates it', () => {
  assert.deepEqual([...ARTIFACT_ORIGINS], ['generated']);
  assert.deepEqual([...NAMING_EVALUATED_ARTIFACT_ORIGINS], []);
  assert.deepEqual([...TREE_EVALUATED_ARTIFACT_ORIGINS], []);
  assert.ok(Object.isFrozen(NAMING_EVALUATED_ARTIFACT_ORIGINS));
  assert.ok(Object.isFrozen(TREE_EVALUATED_ARTIFACT_ORIGINS));
});

test('fixture declaration-order: normalization sorts by UTF-16 code units, whatever the declared order', () => {
  const declared = [generated('b'), generated('a/x'), generated('B'), generated('a-b'), generated('Z')];
  const normalized = normalizeArtifactDeclarations(declared);
  // Upper case precedes lower case and `-` (U+002D) precedes `/` (U+002F): no locale collation.
  assert.deepEqual(normalized.map((declaration) => declaration.path), ['B', 'Z', 'a-b', 'a/x', 'b']);
  assert.deepEqual(normalizeArtifactDeclarations([...declared].reverse()), normalized);
  assert.equal(compareArtifactPaths('B', 'a'), -1);
  assert.equal(compareArtifactPaths('a', 'a'), 0);
});

test('normalization keeps exactly path and origin and does not mutate its input', () => {
  const declared = [generated('z'), generated('a')];
  const snapshot = JSON.stringify(declared);
  const normalized = normalizeArtifactDeclarations(declared);
  assert.equal(JSON.stringify(declared), snapshot);
  assert.deepEqual(normalized, [generated('a'), generated('z')]);
  assert.deepEqual(normalized.map((declaration) => Object.keys(declaration)), [['path', 'origin'], ['path', 'origin']]);
});

test('fixture rejected-forms: every rejected path form in proposal §7.1 is rejected with its own reason', () => {
  const cases = [
    ['', /must be a non-empty string/u],
    [' dist', /leading or trailing whitespace/u],
    ['dist\t', /leading or trailing whitespace/u],
    ['public\\wasm', /Windows "\\" separators/u],
    ['/dist', /absolute and UNC paths/u],
    ['//server/share', /absolute and UNC paths/u],
    ['C:/dist', /drive letters/u],
    ['c:dist', /drive letters/u],
    ['dist/*.js', /pattern character "\*"/u],
    ['dist/?', /pattern character "\?"/u],
    ['dist/[ab]', /pattern character "\["/u],
    ['dist/a]', /pattern character "\]"/u],
    ['dist/{a,b}', /pattern character "\{"/u],
    ['dist/a}', /pattern character "\}"/u],
    ['dist/', /must not end with "\/"/u],
    ['a//b', /empty segments/u],
    ['./dist', /"\." or "\.\." segments/u],
    ['dist/..', /"\." or "\.\." segments/u],
    ['a/./b', /"\." or "\.\." segments/u],
  ];
  for (const [declaredPath, reason] of cases) {
    const problem = findArtifactDeclarationsProblem([generated(declaredPath)]);
    assert.match(problem ?? '', reason, `expected ${JSON.stringify(declaredPath)} to be rejected`);
    assert.match(problem, /^artifacts\[0\]\.path/u);
  }
  // Names that only resemble a rejected form are ordinary segments.
  for (const declaredPath of ['.cache', 'a/.b', '..a', 'dist-old', 'a b/c']) {
    assert.equal(findArtifactDeclarationsProblem([generated(declaredPath)]), null, declaredPath);
  }
});

test('fixture rejected-forms: shape, field and origin violations are rejected', () => {
  assert.match(findArtifactDeclarationsProblem({}), /artifacts must be an array/u);
  assert.match(findArtifactDeclarationsProblem(['dist']), /artifacts\[0\] must be an object/u);
  assert.match(findArtifactDeclarationsProblem([null]), /artifacts\[0\] must be an object/u);
  assert.match(
    findArtifactDeclarationsProblem([{ path: 'dist', origin: 'generated', producer: 'vite' }]),
    /artifacts\[0\] contains unknown key "producer"/u,
  );
  assert.match(findArtifactDeclarationsProblem([{ origin: 'generated' }]), /artifacts\[0\]\.path must be a non-empty string/u);
  assert.match(findArtifactDeclarationsProblem([{ path: 'dist' }]), /artifacts\[0\]\.origin must be one of: "generated"/u);
  assert.match(
    findArtifactDeclarationsProblem([{ path: 'dist', origin: 'vendored' }]),
    /artifacts\[0\]\.origin must be one of: "generated" \(path "dist"\)/u,
  );
  assert.match(findArtifactDeclarationsProblem([generated('a'), { path: 'b', origin: 'Generated' }]), /artifacts\[1\]\.origin/u);
});

test('fixture rejected-forms: duplicates and overlapping declarations are rejected by segments', () => {
  assert.match(findArtifactDeclarationsProblem([generated('dist'), generated('dist')]), /declares "dist" more than once/u);
  assert.match(
    findArtifactDeclarationsProblem([generated('dist'), generated('dist/cache')]),
    /overlap: "dist\/cache" lies under "dist"/u,
  );
  assert.match(
    findArtifactDeclarationsProblem([generated('a/b/c'), generated('x'), generated('a/b')]),
    /overlap: "a\/b\/c" lies under "a\/b"/u,
  );
  // Prefixes that are not whole segments do not overlap.
  assert.equal(findArtifactDeclarationsProblem([generated('dist'), generated('dist-old'), generated('distribution/x')]), null);
  assert.throws(() => normalizeArtifactDeclarations([generated('dist'), generated('dist/x')]), /Invalid validator config: artifacts declarations overlap/u);
});

test('fixture empty-declarations: absent or empty declarations leave the population and emit no record', () => {
  const selectedPaths = ['dist/a.js', 'src/a.logic.mjs'];
  for (const declarations of [undefined, []]) {
    const result = applyArtifactDeclarations(selectedPaths, { declarations, evaluatedOrigins: SLICE_POLICY });
    assert.equal(result.evaluatedPaths, selectedPaths);
    assert.deepEqual(result.artifactDeclarations, []);
  }
  assert.throws(() => applyArtifactDeclarations(selectedPaths, { declarations: [] }), /evaluatedOrigins/u);
});

test('fixture segment-boundaries: `dist` covers itself and descendants, never `dist-old` or `distribution`', () => {
  const selectedPaths = ['dist', 'dist/a.js', 'dist/deep/b.js', 'dist-old/c.js', 'distribution/x.js', 'src/dist.js'];
  const result = applyArtifactDeclarations(selectedPaths, { declarations: [generated('dist')], evaluatedOrigins: SLICE_POLICY });
  assert.deepEqual(result.evaluatedPaths, ['dist-old/c.js', 'distribution/x.js', 'src/dist.js']);
  assert.deepEqual(result.artifactDeclarations, [{ path: 'dist', origin: 'generated', evaluated: false, matchedPaths: 3 }]);
});

test('fixture case-mismatch: coverage is case-sensitive', () => {
  const result = applyArtifactDeclarations(['dist/a.js', 'Dist/b.js'], {
    declarations: [generated('DIST')],
    evaluatedOrigins: SLICE_POLICY,
  });
  assert.deepEqual(result.evaluatedPaths, ['dist/a.js', 'Dist/b.js']);
  assert.equal(result.artifactDeclarations[0].matchedPaths, 0);
});

test('fixture absent-path: a declaration that covers nothing is valid and reports zero', () => {
  const result = applyArtifactDeclarations(['src/a.logic.mjs'], {
    declarations: [generated('build/out')],
    evaluatedOrigins: SLICE_POLICY,
  });
  assert.deepEqual(result.evaluatedPaths, ['src/a.logic.mjs']);
  assert.deepEqual(result.artifactDeclarations, [{ path: 'build/out', origin: 'generated', evaluated: false, matchedPaths: 0 }]);
});

test('fixture mixed-children: authored siblings of a declared folder stay; ancestors are never classified', () => {
  const selectedPaths = ['public/index.logic.mjs', 'public/wasm/a.js', 'public/wasm/b.js', 'public/wasm-notes.md'];
  const result = applyArtifactDeclarations(selectedPaths, {
    declarations: [generated('public/wasm')],
    evaluatedOrigins: SLICE_POLICY,
  });
  assert.deepEqual(result.evaluatedPaths, ['public/index.logic.mjs', 'public/wasm-notes.md']);
  assert.equal(result.artifactDeclarations[0].matchedPaths, 2);
  assert.equal(isPathDeclaredNotEvaluated('public', result.artifactDeclarations), false);
  assert.equal(isPathDeclaredNotEvaluated('public/wasm', result.artifactDeclarations), true);
});

test('fixture evaluating-policy: a slice that evaluates `generated` keeps declared paths with their record', () => {
  const selectedPaths = ['dist/a.js', 'public/wasm/a.js', 'src/a.logic.mjs'];
  const declarations = [generated('public/wasm'), generated('dist')];
  const result = applyArtifactDeclarations(selectedPaths, { declarations, evaluatedOrigins: EVALUATES_GENERATED });
  assert.deepEqual(result.evaluatedPaths, selectedPaths);
  assert.deepEqual(result.artifactDeclarations, [
    { path: 'dist', origin: 'generated', evaluated: true, matchedPaths: 1 },
    { path: 'public/wasm', origin: 'generated', evaluated: true, matchedPaths: 1 },
  ]);
  assert.equal(isPathDeclaredNotEvaluated('dist', result.artifactDeclarations), false);
});

test('fixture declaration-order: records and evaluated paths do not depend on declaration or path order', () => {
  const declarations = [generated('b'), generated('a')];
  const forward = applyArtifactDeclarations(['a/1', 'b/1', 'c/1'], { declarations, evaluatedOrigins: SLICE_POLICY });
  const reverse = applyArtifactDeclarations(['c/1', 'b/1', 'a/1'], { declarations: [...declarations].reverse(), evaluatedOrigins: SLICE_POLICY });
  assert.deepEqual(forward.artifactDeclarations, reverse.artifactDeclarations);
  assert.deepEqual(forward.artifactDeclarations.map((record) => record.path), ['a', 'b']);
  assert.deepEqual(forward.evaluatedPaths, ['c/1']);
  assert.deepEqual(reverse.evaluatedPaths, ['c/1']);
});

test('applyArtifactDeclarations validates declarations from a programmatic caller', () => {
  assert.throws(
    () => applyArtifactDeclarations(['a'], { declarations: [generated('dist/*')], evaluatedOrigins: SLICE_POLICY }),
    /Invalid validator config: artifacts\[0\]\.path "dist\/\*"/u,
  );
});
