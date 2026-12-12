import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { VALIDATOR_CONFIG_VERSION } from '../src/core/config/validator-config.contracts.mjs';
import { ARTIFACT_DECLARATION_FIELDS, ARTIFACT_ORIGINS } from '../src/core/artifact-declarations.contracts.mjs';

test('validator config schema version const matches runtime contract version', () => {
  const schemaPath = path.join(
    process.cwd(),
    'src/validator-config.schema.json',
  );
  const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));

  assert.equal(schema?.properties?.version?.const, VALIDATOR_CONFIG_VERSION);
});


test('validator config schema declares no registry-record surfaces (#41)', () => {
  const schemaPath = path.join(
    process.cwd(),
    'src/validator-config.schema.json',
  );
  const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));

  assert.equal(schema.additionalProperties, false);
  // `linguisticProfile` (validator config spec §10, calculogic-validator#150) selects a language
  // profile; it carries no registry record. `artifacts` (validator config spec §11,
  // calculogic-validator#225) declares repository facts; it carries no registry record either.
  assert.deepEqual(Object.keys(schema.properties).sort(), ['$schema', 'artifacts', 'linguisticProfile', 'strictExit', 'version']);
});

test('validator config schema artifact declarations match the runtime contract (#225)', () => {
  const schemaPath = path.join(
    process.cwd(),
    'src/validator-config.schema.json',
  );
  const items = JSON.parse(fs.readFileSync(schemaPath, 'utf8')).properties.artifacts.items;

  assert.equal(items.additionalProperties, false);
  assert.deepEqual([...items.required].sort(), [...ARTIFACT_DECLARATION_FIELDS].sort());
  assert.deepEqual(Object.keys(items.properties).sort(), [...ARTIFACT_DECLARATION_FIELDS].sort());
  assert.deepEqual(items.properties.origin.enum, [...ARTIFACT_ORIGINS]);
});

test('legacy core schema path is not independently maintained', () => {
  const legacySchemaPath = path.join(
    process.cwd(),
    'src/core/config/validator-config.schema.json',
  );

  assert.equal(fs.existsSync(legacySchemaPath), false);
});

