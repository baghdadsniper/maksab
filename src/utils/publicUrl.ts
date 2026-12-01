/** Prefix a public-folder path with Vite's base, so GitHub Pages project URLs resolve. */
export function publicUrl(path: string): string {
  const normalized = path.startsWith('/') ? path.slice(1) : path;
  return `${import.meta.env.BASE_URL}${normalized}`;
}
