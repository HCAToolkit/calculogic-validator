// Tree's artifact applicability policy (calculogic-validator#225; Tree spec, "Artifact declarations"):
// the declared origins Tree's checks evaluate. Tree's checks judge the authored structure, so a path
// declared `generated` is left out of Tree's selected paths, hence its addressed snapshot and evidence,
// and a top-level directory whose own path is declared `generated` is left out of the top-level scan.
// Slice-owned knowledge: not a registry and not consumer-configurable (SD5).
export const TREE_EVALUATED_ARTIFACT_ORIGINS = Object.freeze([]);
