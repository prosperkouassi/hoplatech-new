export const privateNoStore = "private, no-store, no-cache, max-age=0, must-revalidate";

const productionOrigin = "https://alteractweb.com";
const loopbackHosts = new Set(["localhost", "127.0.0.1", "[::1]"]);

export function hasAllowedMutationOrigin(request: Request): boolean {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site" || fetchSite === "same-site") return false;

  const origin = request.headers.get("origin");
  if (origin === null) return true;
  if (origin === (process.env.SITE_ORIGIN || productionOrigin)) return true;

  // Direct loopback previews can use a different loopback alias from the Node bind address.
  const requestUrl = new URL(request.url);
  if (!loopbackHosts.has(requestUrl.hostname)) return false;

  try {
    const originUrl = new URL(origin);
    return (
      loopbackHosts.has(originUrl.hostname) &&
      originUrl.host === request.headers.get("host") &&
      originUrl.protocol === requestUrl.protocol &&
      origin === originUrl.origin
    );
  } catch {
    return false;
  }
}
