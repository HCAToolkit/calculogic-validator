import { runNamingValidator } from '../../naming/src/naming-validator.host.mjs';
import {
  runTreeStructureAdvisor,
  summarizeFindings as summarizeTreeStructureAdvisorFindings,
} from '../../tree/src/tree-structure-advisor.host.mjs';
import { TREE_REGISTRY_SLICE_ID } from '../../tree/src/registries/tree-registry-inventory.knowledge.mjs';

const runNamingValidatorHook = (repositoryRoot, options = {}) => {
  const scope = options.scope;
  const targets = options.targets;
  const registryResolution = options.registryResolution;
  const namingResult = runNamingValidator(repositoryRoot, {
    scope,
    targets,
    registryResolution,
    artifactDeclarations: options.artifactDeclarations,
  });
  const summary = namingResult.summary;
  const meta = {};

  if (namingResult.filters?.isFiltered) {
    meta.filters = {
      isFiltered: true,
      targets: namingResult.filters.targets,
    };
  }

  if (namingResult.scopeExclusions?.length > 0) {
    meta.scopeExclusions = namingResult.scopeExclusions;
  }

  // Artifact declaration provenance (#225, report schema §6); kept apart from `scopeExclusions`.
  if (namingResult.artifactDeclarations?.length > 0) {
    meta.artifactDeclarations = namingResult.artifactDeclarations;
  }

  if (namingResult.registry) {
    meta.registry = namingResult.registry;
  }

  if (namingResult.registryProvenance) {
    meta.registryProvenance = namingResult.registryProvenance;
  }

  return {
    scope: namingResult.scope,
    totalFilesScanned: namingResult.totalFilesScanned,
    findings: namingResult.findings,
    summary,
    ...(Object.keys(meta).length > 0 ? { meta } : {}),
  };
};

const runTreeStructureAdvisorHook = (repositoryRoot, options = {}) => {
  const scope = options.scope;
  const targets = options.targets;
  const treeStructureAdvisorResult = runTreeStructureAdvisor(repositoryRoot, {
    scope,
    targets,
    namingSemanticFamilyBridge: options.namingSemanticFamilyBridge,
    namingSemanticEvidenceEnrichment: options.namingSemanticEvidenceEnrichment,
    interpretFolderLabel: options.interpretFolderLabel,
    // Opaque Naming staging value (calculogic-validator#150): transported, never read here.
    lexicalProfile: options.lexicalProfile,
    // Opaque Naming staging value (calculogic-validator#162, bridge contract §4.9): transported, never read here.
    roleCategoryVocabulary: options.roleCategoryVocabulary,
    registryResolution: options.registryResolution,
    registryRoots: options.registryResolution?.registryRoots,
    artifactDeclarations: options.artifactDeclarations,
  });
  const summary = summarizeTreeStructureAdvisorFindings(treeStructureAdvisorResult.findings);
  const meta = {};

  if (treeStructureAdvisorResult.filters?.isFiltered) {
    meta.filters = {
      isFiltered: true,
      targets: treeStructureAdvisorResult.filters.targets,
    };
  }

  if (treeStructureAdvisorResult.scopeExclusions?.length > 0) {
    meta.scopeExclusions = treeStructureAdvisorResult.scopeExclusions;
  }

  // Artifact declaration provenance (#225, report schema §6); kept apart from `scopeExclusions`.
  if (treeStructureAdvisorResult.artifactDeclarations?.length > 0) {
    meta.artifactDeclarations = treeStructureAdvisorResult.artifactDeclarations;
  }

  // Tree's own registries, from the run's one lifecycle resolution (lifecycle spec §11.2).
  const treeRegistryProvenance = options.registryResolution?.registryProvenance?.[TREE_REGISTRY_SLICE_ID];
  if (treeRegistryProvenance) {
    meta.registryProvenance = treeRegistryProvenance;
  }

  // Tree spec S2.12 B6: the Stage 2 status, conformance and provenance the Stage 2-governed codes rest on.
  if (treeStructureAdvisorResult.semanticHomeReasoning) {
    meta.semanticHomeReasoning = treeStructureAdvisorResult.semanticHomeReasoning;
  }

  // Tree spec S2.16: the organizational-placement provenance and relation counts `TREE_FAMILY_SCATTERED` rests on.
  if (treeStructureAdvisorResult.organizationalPlacement) {
    meta.organizationalPlacement = treeStructureAdvisorResult.organizationalPlacement;
  }

  // Tree spec S3.13.7: the Stage 3 eligibility, policy source and exclusion counts the advisory code rests on.
  if (treeStructureAdvisorResult.emergentBoundaryReasoning) {
    meta.emergentBoundaryReasoning = treeStructureAdvisorResult.emergentBoundaryReasoning;
  }

  return {
    scope: treeStructureAdvisorResult.scope,
    totalFilesScanned: treeStructureAdvisorResult.totalFilesScanned,
    findings: treeStructureAdvisorResult.findings,
    summary,
    ...(Object.keys(meta).length > 0 ? { meta } : {}),
  };
};

const REPORT_CAPTURE_DEFAULT_OPTIONS = {
  captureCommand: 'calculogic-report-capture',
  json: true,
  dir: './.reports',
  keep: 20,
};

const buildValidatorReportCapturePresets = ({
  scriptNamespace,
  profileId,
  commandExecutable,
  commandArgsPrefix = [],
  prefixBase,
  semanticPolicyOwner,
  scopes,
}) =>
  scopes.map((scope) => ({
    scriptName: `report:${scriptNamespace}:${scope}`,
    profileId,
    commandSurface: 'validator-report-capture',
    semanticPolicyOwner,
    capture: {
      ...REPORT_CAPTURE_DEFAULT_OPTIONS,
      prefix: `${prefixBase}-${scope}`,
    },
    wrappedCommand: {
      executable: commandExecutable,
      args: [...commandArgsPrefix, `--scope=${scope}`],
    },
  }));

const namingValidatorSliceReportCapturePresets = [
  ...buildValidatorReportCapturePresets({
    scriptNamespace: 'naming',
    profileId: 'naming',
      commandExecutable: 'node',
      commandArgsPrefix: ['--experimental-strip-types', 'scripts/validate-naming.host.mjs'],
    prefixBase: 'naming',
    semanticPolicyOwner: 'naming',
    scopes: ['repo', 'app', 'docs'],
  }),
  {
    scriptName: 'report:naming:validator',
    profileId: 'naming',
    commandSurface: 'validator-report-capture',
    semanticPolicyOwner: 'naming',
    capture: {
      ...REPORT_CAPTURE_DEFAULT_OPTIONS,
      prefix: 'naming-validator',
    },
    wrappedCommand: {
      executable: 'node',
      args: ['--experimental-strip-types', 'scripts/validate-naming.host.mjs','--scope=validator'],
    },
  },
  {
    scriptName: 'report:naming:validator:entry',
    profileId: 'naming',
    commandSurface: 'validator-report-capture',
    semanticPolicyOwner: 'naming',
    capture: {
      ...REPORT_CAPTURE_DEFAULT_OPTIONS,
      prefix: 'naming-validator-entry',
    },
    wrappedCommand: {
      executable: 'node',
      args: ['--experimental-strip-types', 'scripts/validate-naming.host.mjs',
        '--scope=validator',
        '--target',
        'bin',
        '--target',
        'scripts',
      ],
    },
  },
  ...['naming', 'tree', 'doc'].map((targetName) => ({
    scriptName: `report:naming:validator:${targetName}`,
    profileId: 'naming',
    commandSurface: 'validator-report-capture',
    semanticPolicyOwner: 'naming',
    capture: {
      ...REPORT_CAPTURE_DEFAULT_OPTIONS,
      prefix: `naming-validator-${targetName}`,
    },
    wrappedCommand: {
      executable: 'node',
      args: ['--experimental-strip-types', 'scripts/validate-naming.host.mjs',
        '--scope=validator',
        '--target',
        `${targetName}`,
      ],
    },
  })),
  {
    scriptName: 'report:naming:system',
    profileId: 'naming',
    commandSurface: 'validator-report-capture',
    semanticPolicyOwner: 'naming',
    capture: {
      ...REPORT_CAPTURE_DEFAULT_OPTIONS,
      prefix: 'naming-system',
    },
    wrappedCommand: {
      executable: 'node',
      args: ['--experimental-strip-types', 'scripts/validate-naming.host.mjs','--scope=system'],
    },
  },
];

export const VALIDATOR_REPORT_CAPTURE_PRESETS = [
  ...namingValidatorSliceReportCapturePresets,
  ...buildValidatorReportCapturePresets({
    scriptNamespace: 'all',
    profileId: 'validate-all',
      commandExecutable: 'node',
      commandArgsPrefix: ['--experimental-strip-types', 'scripts/validate-all.host.mjs'],
    prefixBase: 'validate-all',
    semanticPolicyOwner: 'suite-core-runner',
    scopes: ['repo', 'app', 'docs', 'validator', 'system'],
  }),
  ...buildValidatorReportCapturePresets({
    scriptNamespace: 'tree',
    profileId: 'tree-structure-advisor',
      commandExecutable: 'node',
      commandArgsPrefix: ['--experimental-strip-types', 'scripts/validate-tree.host.mjs'],
    prefixBase: 'validate-tree',
    semanticPolicyOwner: 'tree',
    scopes: ['repo', 'app', 'docs', 'validator', 'system'],
  }),
  {
    scriptName: 'report:addressing:get-tree:validator',
    profileId: 'addressing-get-tree',
    commandSurface: 'validator-report-capture',
    semanticPolicyOwner: 'addressing-deferred',
    capture: {
      ...REPORT_CAPTURE_DEFAULT_OPTIONS,
      prefix: 'addressing-get-tree-validator',
    },
    wrappedCommand: {
      executable: 'npm',
      args: ['run', 'addressing:get-tree', '--', '--scope=validator', '--format=both'],
    },
  },
];

export const VALIDATOR_REGISTRY = [
  {
    id: 'naming',
    description: 'Filename naming validator (report-mode).',
    metadata: {
      sliceId: 'naming',
      report: {
        entryId: 'naming',
        validatorId: 'naming',
        description: 'Filename naming validator (report-mode).',
        mode: 'report',
        profileId: 'naming',
      },
      commands: {
        repoLocalNpmScript: 'validate:naming',
        repoLocalNpmInvocation: 'npm run validate:naming --',
          commandExecutable: 'node --experimental-strip-types scripts/validate-naming.host.mjs',
      },
      packageBin: {
        expectedName: 'calculogic-validate-naming',
        available: true,
      },
      runner: {
        defaultIncludedInValidateAll: true,
        directRunnable: true,
        runnerOnly: false,
        selectionId: 'naming',
      },
      bridge: {
        provides: [
          {
            id: 'naming-semantic-family-bridge',
            consumerValidatorIds: ['tree-structure-advisor'],
            stagedBy: 'validator-runner',
          },
        ],
        consumes: [],
      },
      reportCapture: {
        profileId: 'naming',
        scriptPattern: 'report:naming:<scope>',
        prefixPattern: 'naming-<scope>',
        scopes: ['repo', 'app', 'docs', 'validator', 'system'],
      },
      compatibility: {
        behaviorPreservingMetadataOnly: true,
        selectedByRegistryId: true,
        reportShapeDrivenByRunner: true,
      },
    },
    run: runNamingValidatorHook,
  },
  {
    id: 'tree-structure-advisor',
    description: 'Repository tree structure advisory validator (report-only).',
    metadata: {
      sliceId: 'tree-structure-advisor',
      report: {
        entryId: 'tree-structure-advisor',
        validatorId: 'tree-structure-advisor',
        description: 'Repository tree structure advisory validator (report-only).',
        mode: 'report',
        profileId: 'tree-structure-advisor',
      },
      commands: {
        repoLocalNpmScript: 'validate:tree',
        repoLocalNpmInvocation: 'npm run validate:tree --',
          commandExecutable: 'node --experimental-strip-types scripts/validate-tree.host.mjs',
      },
      packageBin: {
        expectedName: 'calculogic-validate-tree',
        available: true,
      },
      runner: {
        defaultIncludedInValidateAll: true,
        directRunnable: true,
        runnerOnly: false,
        selectionId: 'tree-structure-advisor',
      },
      bridge: {
        provides: [],
        consumes: [
          {
            id: 'naming-semantic-family-bridge',
            providerValidatorId: 'naming',
            stagedBy: 'validator-runner',
          },
        ],
      },
      reportCapture: {
        profileId: 'tree-structure-advisor',
        scriptPattern: 'report:tree:<scope>',
        prefixPattern: 'validate-tree-<scope>',
        scopes: ['repo', 'app', 'docs', 'validator', 'system'],
      },
      compatibility: {
        behaviorPreservingMetadataOnly: true,
        selectedByRegistryId: true,
        reportShapeDrivenByRunner: true,
      },
    },
    run: runTreeStructureAdvisorHook,
  },
];

export const listRegisteredValidators = () =>
  VALIDATOR_REGISTRY.map((validator) => validator.id).sort((a, b) => a.localeCompare(b));

export const getValidatorById = (id) =>
  VALIDATOR_REGISTRY.find((validator) => validator.id === id) ?? null;
