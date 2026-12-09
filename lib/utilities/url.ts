const ALLOWED_HOSTS = new Set([
  "github.com",
  "www.linkedin.com",
  "linkedin.com",
  "cambodia-portfolio.vercel.app",
]);

/**
 * Returns the URL only if it is https and on an allow-listed host.
 * Every outbound link on the site passes through here.
 */
export function safeExternalUrl(input: string): string | null {
  try {
    const url = new URL(input);
    if (url.protocol !== "https:") return null;
    if (!ALLOWED_HOSTS.has(url.hostname)) return null;
    return url.toString();
  } catch {
    return null;
  }
}

/** mailto: links are only built from a syntactically plain address. */
export function mailtoHref(email: string): string | null {
  return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email) ? `mailto:${email}` : null;
}
