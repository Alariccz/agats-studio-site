export const LEGACY_PLACEHOLDER_PROJECT_IDS = new Set([
  "client-one",
  "client-two",
  "client-three",
]);

export const LEGACY_PLACEHOLDER_PROJECT_NAMES = new Set([
  "client one",
  "client two",
  "client three",
]);

export const LEGACY_PLACEHOLDER_CLIENT_NAMES = new Set([
  "northline",
  "kineta",
  "solaris",
  "velour",
  "crested",
  "monolith",
  "lumina",
  "verdant",
]);

export function isPlaceholderProject(project: {
  id?: string;
  name: string;
}): boolean {
  const id = (project.id ?? "").trim().toLowerCase();
  const name = project.name.trim().toLowerCase();
  if (LEGACY_PLACEHOLDER_PROJECT_IDS.has(id)) return true;
  if (LEGACY_PLACEHOLDER_PROJECT_NAMES.has(name)) return true;
  return /^client\s+(one|two|three)$/i.test(project.name.trim());
}

export function isPlaceholderClient(client: {
  id?: string;
  name: string;
}): boolean {
  const name = client.name.trim().toLowerCase();
  return LEGACY_PLACEHOLDER_CLIENT_NAMES.has(name);
}
