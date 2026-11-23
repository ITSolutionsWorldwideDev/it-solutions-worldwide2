// utils/slugify.ts

/**
 * Converts any string (e.g. a job title) into a clean, SEO-friendly URL slug.
 * - Normalizes accents/diacritics: "Coördinator" -> "coordinator"
 * - Converts slashes & pipes to spaces so they don't cause double hyphens
 * - Replaces & with "and"
 * - Replaces non-alphanumeric characters with hyphens
 * - Collapses multiple consecutive hyphens (--- -> -)
 * - Trims leading and trailing hyphens
 *
 * Example:
 * "IT-servicemedewerker / Werkplekbeheerder - Amsterdam"
 * -> "it-servicemedewerker-werkplekbeheerder-amsterdam"
 */
export function slugify(text: string): string {
  if (!text) return "";
  return text
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove diacritics
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[/\\|]/g, " ") // slashes and pipes become space
    .replace(/[^a-z0-9\s-]/g, "") // remove remaining non-alphanumeric chars
    .replace(/[\s_]+/g, "-") // spaces & underscores -> hyphen
    .replace(/-+/g, "-") // collapse multiple hyphens into a single hyphen (fixes ---)
    .replace(/^-+|-+$/g, ""); // trim leading and trailing hyphens
}

export default slugify;
