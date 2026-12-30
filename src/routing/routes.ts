export function sitePaths(base = "/") {
  const home = base.endsWith("/") ? base : `${base}/`;
  return { home, app: `${home}app` };
}

export function resolveRoute(pathname: string, base = "/"): "landing" | "app" | "not-found" {
  const paths = sitePaths(base);
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === (paths.home.replace(/\/+$/, "") || "/")) return "landing";
  if (path === paths.app) return "app";
  return "not-found";
}
