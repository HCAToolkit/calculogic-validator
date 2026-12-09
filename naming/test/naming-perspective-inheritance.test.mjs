import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { validateNamingRegistrySet } from '../src/registries/registry-state.logic.mjs';
import { NAMING_BUILTIN_REGISTRY_ROOT } from '../src/registries/naming-registry-inventory.knowledge.mjs';
import { REGISTRY_LIFECYCLE_SLICES } from '../../src/core/registry-lifecycle/registry-lifecycle-inventory.knowledge.mjs';
import { resolveRegistryLifecyclePaths } from '../../src/core/registry-lifecycle/registry-lifecycle-state.logic.mjs';
import { assessCustomRegistrySet } from '../../src/core/registry-lifecycle/registry-lifecycle-assessment.logic.mjs';
import { initCustomRegistrySet } from '../../src/core/registry-lifecycle/registry-lifecycle-init.logic.mjs';
import { resolveActiveRegistrySet } from '../../src/core/registry-lifecycle/registry-lifecycle-resolution.logic.mjs';
import { useRegistrySet } from '../../src/core/registry-lifecycle/registry-lifecycle-use.logic.mjs';
import {
  introducedSliceFailures,
  serializeRegistryPayload,
} from '../../src/core/registry-lifecycle/registry-lifecycle-slice-apply.logic.mjs';

// Style inheritance rules (FileNamingMasterList-V1_1.md, "Role meaning assignments and style
// inheritance"), enforced by Naming registry-set validation for every registry root.

const PERSPECTIVE_FILE = 'category-role-perspective.registry.json';
const PERSPECTIVE_ID = 'naming/category-role-perspective';

const readJson = (filePath) => JSON.parse(fs.readFileSync(filePath, 'utf8'));
const roleIn = (payload, category, role) => payload.rolesByCategory[category].find((entry) => entry.role === role);
const resultsStyle = (payload) => roleIn(payload, 'concern-style', 'results-style');

// Naming validation failures for a copy of the Builtin root whose perspective `update` changed.
const perspectiveFailuresAfter = (update) => {
  const registryRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'naming-perspective-inheritance-'));
  try {
    fs.cpSync(NAMING_BUILTIN_REGISTRY_ROOT, registryRoot, { recursive: true });
    const filePath = path.join(registryRoot, PERSPECTIVE_FILE);
    const payload = readJson(filePath);
    update(payload);
    fs.writeFileSync(filePath, serializeRegistryPayload(payload));
    return validateNamingRegistrySet(registryRoot);
  } finally {
    fs.rmSync(registryRoot, { recursive: true, force: true });
  }
};

const assertPerspectiveFails = (update, detail) => {
  const failures = perspectiveFailuresAfter(update);
  assert.deepEqual(failures.map((failure) => failure.registryId), [PERSPECTIVE_ID]);
  assert.match(failures[0].detail, detail);
};

test('the Builtin derived roles satisfy every inheritance rule', () => {
  assert.deepEqual(validateNamingRegistrySet(NAMING_BUILTIN_REGISTRY_ROOT), []);
});

test('meaning lists compare as sets: order does not matter', () => {
  assert.deepEqual(
    perspectiveFailuresAfter((payload) => {
      const entry = resultsStyle(payload);
      entry.agnosticCoreMeanings = [...entry.agnosticCoreMeanings].reverse();
      const parent = roleIn(payload, 'concern-core', 'results');
      parent.agnosticCoreMeanings = [...parent.agnosticCoreMeanings].reverse();
    }),
    [],
  );
});

test('roles without inheritsFrom are unaffected', () => {
  assert.deepEqual(
    perspectiveFailuresAfter((payload) => {
      roleIn(payload, 'concern-core', 'logic').agnosticCoreMeanings = ['behavior', 'output'];
    }),
    [],
  );
});

test('the base must equal the parent meanings', () => {
  assertPerspectiveFails(
    (payload) => {
      resultsStyle(payload).baseMeanings = ['structure'];
      resultsStyle(payload).agnosticCoreMeanings = ['structure', 'presentation'];
    },
    /baseMeanings \[structure\] must equal the agnosticCoreMeanings of concern-core\/results \[output\]/u,
  );
});

test('a parent change the derived role does not follow is caught', () => {
  assertPerspectiveFails(
    (payload) => {
      roleIn(payload, 'concern-core', 'results').agnosticCoreMeanings = ['output', 'reference'];
    },
    /results-style\)\.baseMeanings \[output\] must equal/u,
  );
});

test('the full meaning list must equal base together with overlay', () => {
  assertPerspectiveFails(
    (payload) => {
      resultsStyle(payload).agnosticCoreMeanings = ['output'];
    },
    /agnosticCoreMeanings \[output\] must equal baseMeanings together with overlayMeanings \[output, presentation\]/u,
  );
});

test('an overlay must add a meaning its base lacks', () => {
  assertPerspectiveFails(
    (payload) => {
      resultsStyle(payload).overlayMeanings = ['output', 'presentation'];
    },
    /overlayMeanings must add meanings its base lacks; \[output\] repeats baseMeanings/u,
  );
});

test('an empty or missing overlay is rejected', () => {
  assertPerspectiveFails(
    (payload) => {
      resultsStyle(payload).overlayMeanings = [];
    },
    /overlayMeanings must be a non-empty array of agnostic core meanings/u,
  );
  assertPerspectiveFails(
    (payload) => {
      delete resultsStyle(payload).overlayMeanings;
      resultsStyle(payload).agnosticCoreMeanings = ['output'];
    },
    /declares inheritsFrom and must declare overlayMeanings/u,
  );
});

test('a missing base is rejected', () => {
  assertPerspectiveFails(
    (payload) => {
      delete resultsStyle(payload).baseMeanings;
    },
    /declares inheritsFrom and must declare baseMeanings/u,
  );
});

test('a missing parent is rejected by the existing reference check', () => {
  assertPerspectiveFails(
    (payload) => {
      resultsStyle(payload).inheritsFrom = { category: 'concern-core', role: 'missing-role' };
    },
    /inheritsFrom must name a \{ category, role \} present in rolesByCategory/u,
  );
});

test('self-inheritance is rejected', () => {
  assertPerspectiveFails(
    (payload) => {
      resultsStyle(payload).inheritsFrom = { category: 'concern-style', role: 'results-style' };
    },
    /names concern-style\/results-style, which itself declares inheritsFrom; inheritance is limited to depth one/u,
  );
});

test('a two-role cycle is rejected', () => {
  assertPerspectiveFails(
    (payload) => {
      resultsStyle(payload).inheritsFrom = { category: 'concern-style', role: 'build-style' };
      roleIn(payload, 'concern-style', 'build-style').inheritsFrom = { category: 'concern-style', role: 'results-style' };
    },
    /inheritance is limited to depth one/u,
  );
});

test('a multilevel chain is rejected, even when its meanings are consistent', () => {
  assertPerspectiveFails(
    (payload) => {
      // results-style → build-style → build: meaning-consistent, but deeper than one level.
      const entry = resultsStyle(payload);
      entry.inheritsFrom = { category: 'concern-style', role: 'build-style' };
      entry.baseMeanings = ['structure', 'presentation'];
      entry.overlayMeanings = ['output'];
      entry.agnosticCoreMeanings = ['output', 'presentation', 'structure'];
    },
    /names concern-style\/build-style, which itself declares inheritsFrom; inheritance is limited to depth one/u,
  );
});

// An invalid Custom set stays inspectable and repairable through the lifecycle.
const withBrokenCustomSet = (run) => {
  const fixtureRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'naming-perspective-inheritance-custom-'));
  const targetRoot = path.join(fixtureRoot, 'target');
  fs.mkdirSync(targetRoot);
  try {
    initCustomRegistrySet({ targetRoot, validatorVersion: '0.0.0-test', slices: REGISTRY_LIFECYCLE_SLICES });
    const paths = resolveRegistryLifecyclePaths({ targetRoot });
    const customPerspective = path.join(paths.customRoot, 'naming', PERSPECTIVE_FILE);
    const valid = readJson(customPerspective);
    const broken = structuredClone(valid);
    resultsStyle(broken).overlayMeanings = ['output', 'presentation'];
    fs.writeFileSync(customPerspective, serializeRegistryPayload(broken));
    return run({ targetRoot, paths, valid, broken });
  } finally {
    fs.rmSync(fixtureRoot, { recursive: true, force: true });
  }
};

test('a Custom set that breaks an inheritance rule is reported as invalid, not hidden', () => {
  withBrokenCustomSet(({ paths }) => {
    const issues = assessCustomRegistrySet({ paths }).customIssues.filter((issue) => issue.registryId === PERSPECTIVE_ID);
    assert.equal(issues.length, 1);
    assert.equal(issues[0].condition, 'invalid');
    assert.match(issues[0].detail, /overlayMeanings must add meanings its base lacks/u);
  });
});

test('an inactive invalid Custom set never blocks a run; selecting it is refused', () => {
  withBrokenCustomSet(({ targetRoot }) => {
    assert.equal(resolveActiveRegistrySet({ targetRoot }).activeSet, 'builtin');
    assert.throws(() => useRegistrySet({ targetRoot, activeSet: 'custom' }));
  });
});

test('an invalid Custom set stays repairable: a repair introduces no failure, and neither does an unrelated edit', () => {
  withBrokenCustomSet(({ paths, valid, broken }) => {
    const slice = REGISTRY_LIFECYCLE_SLICES.find((candidate) => candidate.sliceId === 'naming');
    const repair = new Map([[PERSPECTIVE_FILE, serializeRegistryPayload(valid)]]);
    assert.deepEqual(introducedSliceFailures({ paths, slice, files: repair }), []);

    const unrelated = structuredClone(broken);
    roleIn(unrelated, 'concern-core', 'logic').notes = 'unrelated edit';
    assert.deepEqual(
      introducedSliceFailures({ paths, slice, files: new Map([[PERSPECTIVE_FILE, serializeRegistryPayload(unrelated)]]) }),
      [],
    );
  });
});

test('an active Custom set that a stricter release finds invalid blocks runs until repaired or switched to Builtin', () => {
  const fixtureRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'naming-perspective-inheritance-active-'));
  const targetRoot = path.join(fixtureRoot, 'target');
  fs.mkdirSync(targetRoot);
  try {
    initCustomRegistrySet({ targetRoot, validatorVersion: '0.0.0-test', slices: REGISTRY_LIFECYCLE_SLICES });
    useRegistrySet({ targetRoot, activeSet: 'custom' });
    assert.equal(resolveActiveRegistrySet({ targetRoot }).activeSet, 'custom');

    const paths = resolveRegistryLifecyclePaths({ targetRoot });
    const customPerspective = path.join(paths.customRoot, 'naming', PERSPECTIVE_FILE);
    const valid = readJson(customPerspective);
    const broken = structuredClone(valid);
    resultsStyle(broken).overlayMeanings = ['output', 'presentation'];
    fs.writeFileSync(customPerspective, serializeRegistryPayload(broken));

    assert.throws(() => resolveActiveRegistrySet({ targetRoot }), /overlayMeanings must add meanings its base lacks/u);
    useRegistrySet({ targetRoot, activeSet: 'builtin' });
    assert.equal(resolveActiveRegistrySet({ targetRoot }).activeSet, 'builtin');

    fs.writeFileSync(customPerspective, serializeRegistryPayload(valid));
    useRegistrySet({ targetRoot, activeSet: 'custom' });
    assert.equal(resolveActiveRegistrySet({ targetRoot }).activeSet, 'custom');
  } finally {
    fs.rmSync(fixtureRoot, { recursive: true, force: true });
  }
});
