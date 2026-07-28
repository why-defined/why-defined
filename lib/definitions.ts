export type { Definition } from "./content-types";
export { courses, definitions } from "./generated-metadata";
import { definitions } from "./generated-metadata";

export function getDefinition(slug: string) {
  return definitions.find((item) => item.slug === slug);
}
