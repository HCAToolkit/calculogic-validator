/**
 * Artifact declarations (calculogic-validator#225; validator config spec §11).
 *
 * A declaration states a repository fact: the artifact at `path` has `origin`. Suite core owns the
 * declaration vocabulary, validation, normalization and the coverage rule; each slice owns which
 * origins its checks evaluate (its applicability policy).
 */

// The closed origin vocabulary. `generated`: materialized at the declared repository location by a tool
// or script rather than written there by hand. It says nothing about the upstream source, ownership or
// semantic responsibility. A new value is added only by contract amendment.
export const ARTIFACT_ORIGINS = Object.freeze(['generated']);

// The closed declaration shape: every declaration has exactly these fields.
export const ARTIFACT_DECLARATION_FIELDS = Object.freeze(['path', 'origin']);

// Pattern characters are rejected: declarations are exact paths, never globs.
export const ARTIFACT_PATH_PATTERN_CHARACTERS = Object.freeze(['*', '?', '[', ']', '{', '}']);
