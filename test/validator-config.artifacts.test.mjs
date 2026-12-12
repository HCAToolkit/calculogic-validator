import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { loadValidatorConfigFromFile } from '../src/core/config/validator-config.logic.mjs';
import { computeConfigDigest } from '../src/core/validator-report-meta.logic.mjs';

// Validator config spec §11 (calculogic-validator#225): the `artifacts` key at load time.
const withConfig = (payload, run) => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'validator-config-artifacts-'));
  const configPath = path.join(directory, 'calculogic-validator.config.json');
  fs.writeFileSync(configPath, JSON.stringify(payload));
  try {
    return run(configPath);
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
};
const load = (payload) => withConfig(payload, (configPath) => loadValidatorConfigFromFile(configPath));

test('fixture declaration-order: declaration order changes neither the normalized config nor configDigest', () => {
  const forward = load({
    version: '0.1',
    artifacts: [
      { path: 'dist', origin: 'generated' },
      { path: 'public/mediapipe-wasm', origin: 'generated' },
    ],
  });
  const reverse = load({
    version: '0.1',
    artifacts: [
      { origin: 'generated', path: 'public/mediapipe-wasm' },
      { origin: 'generated', path: 'dist' },
    ],
  });
  assert.deepEqual(forward, {
    version: '0.1',
    artifacts: [
      { path: 'dist', origin: 'generated' },
      { path: 'public/mediapipe-wasm', origin: 'generated' },
    ],
  });
  assert.deepEqual(reverse, forward);
  assert.equal(computeConfigDigest(reverse), computeConfigDigest(forward));
});

test('fixture empty-declarations: an empty array is retained, so its digest differs from no key', () => {
  const withoutKey = load({ version: '0.1' });
  const withEmpty = load({ version: '0.1', artifacts: [] });
  assert.deepEqual(withoutKey, { version: '0.1' });
  assert.deepEqual(withEmpty, { version: '0.1', artifacts: [] });
  assert.notEqual(computeConfigDigest(withEmpty), computeConfigDigest(withoutKey));
});

test('artifacts keeps the existing keys and their normalization', () => {
  const config = load({
    $schema: './src/validator-config.schema.json',
    version: '0.1',
    strictExit: true,
    artifacts: [{ path: 'dist', origin: 'generated' }],
  });
  assert.deepEqual(config, { version: '0.1', strictExit: true, artifacts: [{ path: 'dist', origin: 'generated' }] });
});

test('fixture rejected-forms: invalid declarations fail as invalid config, naming the declaration', () => {
  const cases = [
    [{ version: '0.1', artifacts: 'dist' }, /Invalid validator config: artifacts must be an array when provided\./u],
    [{ version: '0.1', artifacts: [{ path: 'C:\\dist', origin: 'generated' }] }, /Invalid validator config: artifacts\[0\]\.path "C:\\dist" must use "\/" separators/u],
    [{ version: '0.1', artifacts: [{ path: 'dist/**', origin: 'generated' }] }, /artifacts\[0\]\.path "dist\/\*\*" must be an exact path/u],
    [{ version: '0.1', artifacts: [{ path: 'dist', origin: 'generated', reason: 'build' }] }, /artifacts\[0\] contains unknown key "reason"\./u],
    [{ version: '0.1', artifacts: [{ path: 'dist', origin: 'external' }] }, /artifacts\[0\]\.origin must be one of: "generated"/u],
    [
      { version: '0.1', artifacts: [{ path: 'public', origin: 'generated' }, { path: 'public/wasm', origin: 'generated' }] },
      /Invalid validator config: artifacts declarations overlap: "public\/wasm" lies under "public"\./u,
    ],
  ];
  for (const [payload, message] of cases) {
    assert.throws(() => load(payload), message);
  }
});
