/**
 * Artifact declarations: validation, normalization and coverage (calculogic-validator#225).
 *
 * Contracts: validator config spec §11; suite contracts §6.6.1; report schema §4 and §6.
 * - Validation and normalization run once, with the rest of the validator config.
 * - Coverage is one deterministic, lexical rule: a path is covered when it equals a declared path or
 *   lies under it by whole segments. Declarations never overlap, so at most one covers a path.
 * - Coverage is applied by each slice to the population its own collection already produced. Nothing
 *   is pruned during traversal and no shared inventory is built.
 * - The slice supplies its applicability policy: the origins its checks evaluate.
 */
import {
  ARTIFACT_DECLARATION_FIELDS,
  ARTIFACT_ORIGINS,
  ARTIFACT_PATH_PATTERN_CHARACTERS,
} from './artifact-declarations.contracts.mjs';

const ARTIFACT_ORIGIN_SET = new Set(ARTIFACT_ORIGINS);
const ARTIFACT_DECLARATION_FIELD_SET = new Set(ARTIFACT_DECLARATION_FIELDS);
const DRIVE_LETTER_PATTERN = /^[A-Za-z]:/;
const SURROUNDING_WHITESPACE_PATTERN = /^\s|\s$/;

// UTF-16 code-unit order: locale-independent and case-sensitive (SD8). Used for declarations only.
export const compareArtifactPaths = (left, right) => {
  if (left < right) return -1;
  if (left > right) return 1;
  return 0;
};

const isObjectRecord = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value);

// The first rule a declared path breaks, or null. Rules: validator config spec §11.2.
const findArtifactPathProblem = (declaredPath) => {
  if (typeof declaredPath !== 'string' || declaredPath.length === 0) {
    return 'must be a non-empty string';
  }
  if (SURROUNDING_WHITESPACE_PATTERN.test(declaredPath)) {
    return 'must not have leading or trailing whitespace';
  }
  if (declaredPath.includes('\\')) {
    return 'must use "/" separators (Windows "\\" separators are not accepted)';
  }
  if (declaredPath.startsWith('/')) {
    return 'must be repository-relative (absolute and UNC paths are not accepted)';
  }
  if (DRIVE_LETTER_PATTERN.test(declaredPath)) {
    return 'must be repository-relative (drive letters are not accepted)';
  }
  const patternCharacter = ARTIFACT_PATH_PATTERN_CHARACTERS.find((character) => declaredPath.includes(character));
  if (patternCharacter !== undefined) {
    return `must be an exact path (pattern character "${patternCharacter}" is not accepted)`;
  }
  if (declaredPath.endsWith('/')) {
    return 'must not end with "/"';
  }
  const segments = declaredPath.split('/');
  if (segments.some((segment) => segment.length === 0)) {
    return 'must not contain empty segments';
  }
  if (segments.some((segment) => segment === '.' || segment === '..')) {
    return 'must not contain "." or ".." segments';
  }
  return null;
};

const findArtifactDeclarationProblem = (declaration, index) => {
  const label = `artifacts[${index}]`;
  if (!isObjectRecord(declaration)) {
    return `${label} must be an object.`;
  }
  const unknownField = Object.keys(declaration).find((field) => !ARTIFACT_DECLARATION_FIELD_SET.has(field));
  if (unknownField !== undefined) {
    return `${label} contains unknown key "${unknownField}".`;
  }
  const pathProblem = findArtifactPathProblem(declaration.path);
  if (pathProblem !== null) {
    const shown = typeof declaration.path === 'string' ? ` "${declaration.path}"` : '';
    return `${label}.path${shown} ${pathProblem}.`;
  }
  if (!ARTIFACT_ORIGIN_SET.has(declaration.origin)) {
    return `${label}.origin must be one of: ${ARTIFACT_ORIGINS.map((origin) => `"${origin}"`).join(', ')} (path "${declaration.path}").`;
  }
  return null;
};

const isSameOrUnder = (candidatePath, declaredPath) =>
  candidatePath === declaredPath || candidatePath.startsWith(`${declaredPath}/`);

// Duplicates and overlaps, compared lexically by whole segments (no file system).
const findArtifactOverlapProblem = (declarations) => {
  for (let leftIndex = 0; leftIndex < declarations.length; leftIndex += 1) {
    for (let rightIndex = leftIndex + 1; rightIndex < declarations.length; rightIndex += 1) {
      const left = declarations[leftIndex].path;
      const right = declarations[rightIndex].path;
      if (left === right) {
        return `artifacts declares "${left}" more than once.`;
      }
      if (isSameOrUnder(right, left) || isSameOrUnder(left, right)) {
        const [outer, inner] = isSameOrUnder(right, left) ? [left, right] : [right, left];
        return `artifacts declarations overlap: "${inner}" lies under "${outer}".`;
      }
    }
  }
  return null;
};

// The first problem in an `artifacts` value, or null when it is valid. Validator config spec §11.
export const findArtifactDeclarationsProblem = (artifacts) => {
  if (!Array.isArray(artifacts)) {
    return 'artifacts must be an array when provided.';
  }
  for (let index = 0; index < artifacts.length; index += 1) {
    const problem = findArtifactDeclarationProblem(artifacts[index], index);
    if (problem !== null) return problem;
  }
  return findArtifactOverlapProblem(artifacts);
};

// Normalized form (validator config spec §11.4): exactly `path` and `origin`, sorted by path in UTF-16
// code-unit order. Throws on an invalid value, so a programmatic caller cannot bypass validation.
export const normalizeArtifactDeclarations = (artifacts) => {
  const problem = findArtifactDeclarationsProblem(artifacts);
  if (problem !== null) {
    throw new Error(`Invalid validator config: ${problem}`);
  }
  return artifacts
    .map(({ path: declaredPath, origin }) => ({ path: declaredPath, origin }))
    .sort((left, right) => compareArtifactPaths(left.path, right.path));
};

// Every ancestor-or-self of a repository-relative path, shortest first: `a/b/c` → `a`, `a/b`, `a/b/c`.
const toSelfAndAncestorPaths = (relativePath) => {
  const segments = relativePath.split('/');
  return segments.map((_, index) => segments.slice(0, index + 1).join('/'));
};

// The declaration covering a path, or undefined. Lexical and case-sensitive (SD3).
const findCoveringDeclaration = (relativePath, declarationsByPath) =>
  toSelfAndAncestorPaths(relativePath)
    .map((candidate) => declarationsByPath.get(candidate))
    .find((declaration) => declaration !== undefined);

/**
 * Applies declarations to one slice's selected population (suite contracts §6.6.1).
 *
 * @param {string[]} selectedPaths the slice's selected population: its existing collection after scope,
 *   nested-entry membership, its walk exclusions, its candidate policy and target selection.
 * @param {{ declarations?: Array<{path: string, origin: string}>, evaluatedOrigins: readonly string[] }} options
 *   `evaluatedOrigins` is the slice's own applicability policy.
 * @returns {{ evaluatedPaths: string[], artifactDeclarations: Array<{path, origin, evaluated, matchedPaths}> }}
 *   `evaluatedPaths` keeps the selected order. `artifactDeclarations` holds one record per declaration,
 *   sorted by path, and is empty when there are no declarations. `matchedPaths` counts covered paths in
 *   the selected population, before applicability removes any.
 */
export const applyArtifactDeclarations = (selectedPaths, { declarations, evaluatedOrigins } = {}) => {
  if (!Array.isArray(evaluatedOrigins)) {
    throw new Error('applyArtifactDeclarations requires the slice applicability policy (evaluatedOrigins[]).');
  }
  if (declarations === undefined || declarations.length === 0) {
    return { evaluatedPaths: selectedPaths, artifactDeclarations: [] };
  }

  const normalizedDeclarations = normalizeArtifactDeclarations(declarations);
  const evaluatedOriginSet = new Set(evaluatedOrigins);
  const records = normalizedDeclarations.map(({ path: declaredPath, origin }) => ({
    path: declaredPath,
    origin,
    evaluated: evaluatedOriginSet.has(origin),
    matchedPaths: 0,
  }));
  const recordsByPath = new Map(records.map((record) => [record.path, record]));

  const evaluatedPaths = selectedPaths.filter((selectedPath) => {
    const record = findCoveringDeclaration(selectedPath, recordsByPath);
    if (record === undefined) return true;
    record.matchedPaths += 1;
    return record.evaluated;
  });

  return { evaluatedPaths, artifactDeclarations: records };
};

// Whether one repository-relative path is itself declared with an origin the slice does not evaluate.
// Used by Tree's top-level folder scan, which judges a folder by its own path only (SD7): an ancestor
// of a declared path is never classified.
export const isPathDeclaredNotEvaluated = (relativePath, artifactDeclarationRecords = []) =>
  artifactDeclarationRecords.some((record) => record.path === relativePath && record.evaluated === false);
