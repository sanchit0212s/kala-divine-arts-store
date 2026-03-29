export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function generateSKU(prefix: string, id: string): string {
  return `${prefix.toUpperCase()}-${id.slice(0, 8).toUpperCase()}`;
}
