export function sitePaths(base = "/") {
  const home = base.endsWith("/") ? base : `${base}/`;
  return { home, app: `${home}app`, privacy: `${home}privacidade` };
}

export function resolveRoute(
  pathname: string,
  base = "/",
): "landing" | "app" | "privacy" | "not-found" {
  const paths = sitePaths(base);
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === (paths.home.replace(/\/+$/, "") || "/")) return "landing";
  if (path === paths.app) return "app";
  if (path === paths.privacy) return "privacy";
  return "not-found";
}
