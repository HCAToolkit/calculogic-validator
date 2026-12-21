import { runNamingValidator } from '../naming-validator.host.mjs';
import { loadValidatorConfigFromFile } from '../../../src/core/config/validator-config.logic.mjs';
import {
  computeConfigDigest,
  getValidatorToolVersion,
} from '../../../src/core/validator-report-meta.logic.mjs';
import { deriveExitCodeFromFindings } from '../../../src/core/validator-exit-code.logic.mjs';
import { getSourceSnapshot } from '../../../src/core/source-snapshot.logic.mjs';
import { getValidatorById } from '../../../src/core/validator-registry.knowledge.mjs';
import {
  writeValidatorReportToStdout,
  setValidatorReportExitCode,
} from '../../../src/core/cli/validator-cli-output.logic.mjs';
import {
  printValidatorUsageToStdout,
  printValidatorUsageErrorToStderr,
} from '../../../src/core/cli/validator-cli-usage.logic.mjs';
import { resolveContextualValidatorScopeProfile } from '../../../src/core/validator-scopes.logic.mjs';
import { resolveCliRegistrySet } from '../../../src/core/cli/validator-cli-registry-resolution.logic.mjs';
import {
  prepareRunLinguisticFoundation,
  toLinguisticProfileProvenance,
} from '../../../src/core/config/validator-linguistic-profile.logic.mjs';
import { parseNamingCliArguments } from './naming-cli-args.logic.mjs';
import { buildNamingValidatorReport } from './naming-report-builder.logic.mjs';

export const runNamingCli = ({
  argv,
  usageLines,
  repositoryRoot,
  npmArgForwardingMessage,
  // From `resolveCliRegistrySet`, when the host already resolved for its usage text.
  cliRegistrySet = resolveCliRegistrySet(repositoryRoot),
}) => {
  if (npmArgForwardingMessage) {
    printValidatorUsageErrorToStderr(npmArgForwardingMessage, usageLines);
    return { shouldExit: true, exitCode: 1 };
  }

  let parsed;
  try {
    parsed = parseNamingCliArguments(argv);
  } catch (error) {
    printValidatorUsageErrorToStderr(error.message, usageLines);
    return { shouldExit: true, exitCode: 1 };
  }

  if (parsed.helpRequested) {
    printValidatorUsageToStdout(usageLines);
    return { shouldExit: true, exitCode: 0 };
  }

  // One lifecycle resolution per run; a lifecycle error stops the run before any report.
  if (cliRegistrySet.registryResolutionError) {
    printValidatorUsageErrorToStderr(cliRegistrySet.registryResolutionError.message, usageLines);
    return { shouldExit: true, exitCode: 1 };
  }
  const { registryResolution } = cliRegistrySet;

  const scopeResolution = resolveContextualValidatorScopeProfile(parsed.selectedScope, {
    targetRepositoryRoot: repositoryRoot,
    registryRoots: registryResolution.registryRoots,
  });
  if (scopeResolution.status === 'invalid-scope') {
    printValidatorUsageErrorToStderr(`Invalid scope: ${parsed.selectedScope}`, usageLines);
    return { shouldExit: true, exitCode: 1 };
  }
  if (scopeResolution.status === 'unavailable-scope') {
    printValidatorUsageErrorToStderr(scopeResolution.message, usageLines);
    return { shouldExit: true, exitCode: 1 };
  }
  const selectedScopeProfile = scopeResolution.profile;

  let config;
  let linguisticFoundation;
  try {
    config = parsed.configPath
      ? loadValidatorConfigFromFile(parsed.configPath, { cwd: process.cwd() })
      : undefined;
    // Validator config spec §10.4 stage 2: an unavailable requested profile stops the run.
    linguisticFoundation = prepareRunLinguisticFoundation(config);
  } catch (error) {
    printValidatorUsageErrorToStderr(error.message, usageLines);
    return { shouldExit: true, exitCode: 1 };
  }

  const startedAtDate = new Date();
  let validatorResult;
  try {
    validatorResult = runNamingValidator(repositoryRoot, {
      scope: parsed.selectedScope,
      targets: parsed.targets,
      registryResolution,
      artifactDeclarations: config?.artifacts,
    });
  } catch (error) {
    printValidatorUsageErrorToStderr(error.message, usageLines);
    return { shouldExit: true, exitCode: 1 };
  }

  const endedAtDate = new Date();
  const report = buildNamingValidatorReport({
    ...validatorResult,
    registry: validatorResult.registry,
    toolVersion: getValidatorToolVersion(),
    configDigest: config ? computeConfigDigest(config) : undefined,
    linguisticProfile: toLinguisticProfileProvenance(linguisticFoundation) ?? undefined,
    sourceSnapshot: getSourceSnapshot({ cwd: repositoryRoot }),
    selectedScopeProfile,
    startedAtDate,
    endedAtDate,
    registryEntry: getValidatorById('naming'),
  });

  const effectiveStrictExit = parsed.strict ? true : config?.strictExit === true;

  writeValidatorReportToStdout(report);
  setValidatorReportExitCode(
    deriveExitCodeFromFindings(validatorResult.findings, {
      strict: effectiveStrictExit,
      registryRoots: registryResolution.registryRoots,
    }),
  );

  return { shouldExit: false };
};
