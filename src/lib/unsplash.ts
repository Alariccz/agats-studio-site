/** Resolves full URLs / local uploads directly, or builds an Unsplash URL from a photo id. */
export function unsplashUrl(id: string, width = 1200) {
  if (/^https?:\/\//i.test(id) || id.startsWith("/") || id.startsWith("data:")) {
    return id;
  }
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
}
