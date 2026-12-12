import { CALCULOGIC_VALIDATOR_REPORT_VERSION } from './validator-report.contracts.mjs';
import { VALIDATOR_REGISTRY, getValidatorById } from './validator-registry.knowledge.mjs';
import { getSourceSnapshot } from './source-snapshot.logic.mjs';
import { getValidatorReportIdentity } from './validator-report-identity.logic.mjs';
import { prepareNamingTreeStagingInputs } from '../../naming/src/naming-validator.host.mjs';
import { resolveActiveRegistrySet } from './registry-lifecycle/registry-lifecycle-resolution.logic.mjs';
import { toLinguisticProfileProvenance } from './config/validator-linguistic-profile.logic.mjs';

const toValidatorReportEntry = (registryEntry, validatorResult) => {
  const summary = validatorResult.summary ?? null;
  const counts = summary?.counts;
  const passThroughSummary = summary
    ? Object.fromEntries(Object.entries(summary).filter(([key]) => key !== 'counts'))
    : {};

  const reportIdentity = getValidatorReportIdentity(registryEntry);

  return {
    id: reportIdentity.id,
    validatorId: reportIdentity.validatorId,
    description: reportIdentity.description,
    scope: validatorResult.scope,
    totalFilesScanned: validatorResult.totalFilesScanned,
    ...(counts ? { counts } : {}),
    ...passThroughSummary,
    findings: validatorResult.findings,
    ...(validatorResult.meta ? { meta: validatorResult.meta } : {}),
  };
};

const resolveValidatorsToRun = (selectedValidatorIds) => {
  if (!selectedValidatorIds || selectedValidatorIds.length === 0) {
    return VALIDATOR_REGISTRY;
  }

  const selectedSet = new Set(selectedValidatorIds);
  for (const selectedId of selectedSet) {
    if (!getValidatorById(selectedId)) {
      throw new Error(`Unknown validator id: ${selectedId}`);
    }
  }

  return VALIDATOR_REGISTRY.filter((validator) => selectedSet.has(validator.id));
};

export const runValidatorRunner = (repositoryRoot, options = {}) => {
  const startedAtDate = new Date();
  const validatorsToRun = resolveValidatorsToRun(options.validators);
  const scope = options.scope;
  const targets = options.targets;
  // One lifecycle resolution per run, shared by every slice (#41 registry lifecycle).
  const registryResolution = options.registryResolution ?? resolveActiveRegistrySet({ targetRoot: repositoryRoot });
  // The run's prepared Linguistic Foundation (calculogic-validator#150): transported to Naming's Tree
  // staging unchanged and reported as provenance; never read for lexical content here.
  const linguisticFoundation = options.linguisticFoundation ?? null;
  const linguisticProfile = toLinguisticProfileProvenance(linguisticFoundation);
  // The run's normalized artifact declarations (validator config spec §11), passed to every slice, which
  // applies its own applicability policy (#225).
  const artifactDeclarations = options.config?.artifacts;

  const shouldRunTreeStructureAdvisor = validatorsToRun.some(
    (registryEntry) => registryEntry.id === 'tree-structure-advisor',
  );
  const shouldIncludeNamingReport = validatorsToRun.some(
    (registryEntry) => registryEntry.id === 'naming',
  );
  const namingRegistryEntry = getValidatorById('naming');

  let stagedNamingResult = null;
  // Naming-owned staging inputs for Tree (Tree slice spec S1.1); transported unchanged, never read here.
  let stagedNamingTreeInputs = undefined;
  if (shouldRunTreeStructureAdvisor && namingRegistryEntry) {
    stagedNamingResult = namingRegistryEntry.run(repositoryRoot, { scope, targets, registryResolution, artifactDeclarations });
    stagedNamingTreeInputs = prepareNamingTreeStagingInputs(stagedNamingResult, { registryResolution, linguisticFoundation });
  }

  const validators = validatorsToRun.map((registryEntry) => {
    if (registryEntry.id === 'naming' && shouldIncludeNamingReport && stagedNamingResult) {
      return toValidatorReportEntry(registryEntry, stagedNamingResult);
    }

    const result = registryEntry.run(repositoryRoot, {
      scope,
      targets,
      registryResolution,
      artifactDeclarations,
      ...(registryEntry.id === 'tree-structure-advisor' && stagedNamingTreeInputs ? stagedNamingTreeInputs : {}),
    });
    return toValidatorReportEntry(registryEntry, result);
  });

  const endedAtDate = new Date();
  const sourceSnapshot = getSourceSnapshot({ cwd: repositoryRoot });

  return {
    version: CALCULOGIC_VALIDATOR_REPORT_VERSION,
    mode: 'report',
    ...(scope ? { scope } : {}),
    validatorId: 'runner',
    ...(options.toolVersion ? { toolVersion: options.toolVersion } : {}),
    ...(options.toolVersion ? { validatorVersion: options.toolVersion } : {}),
    ...(options.configDigest ? { configDigest: options.configDigest } : {}),
    ...(linguisticProfile ? { linguisticProfile } : {}),
    registrySet: registryResolution.registrySet,
    registryProvenance: registryResolution.registryProvenance.suite,
    sourceSnapshot,
    startedAt: startedAtDate.toISOString(),
    endedAt: endedAtDate.toISOString(),
    durationMs: endedAtDate.getTime() - startedAtDate.getTime(),
    validators,
  };
};
