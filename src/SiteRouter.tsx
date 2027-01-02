import App from "./App";
import LandingPage from "./pages/LandingPage";
import PrivacyPage from "./pages/PrivacyPage";
import { resolveRoute, sitePaths } from "./routing/routes";

export default function SiteRouter() {
  const paths = sitePaths(import.meta.env.BASE_URL);
  const route = resolveRoute(window.location.pathname, import.meta.env.BASE_URL);

  if (route === "app") return <App />;
  if (route === "landing") return <LandingPage appHref={paths.app} privacyHref={paths.privacy} />;
  if (route === "privacy") return <PrivacyPage homeHref={paths.home} appHref={paths.app} />;

  return (
    <main className="grid min-h-dvh place-content-center gap-5 bg-paper px-6 text-center">
      <p className="text-sm font-bold text-deep">NINHO · 404</p>
      <h1 className="font-display text-4xl font-black">Esse cantinho ainda não existe.</h1>
      <p className="text-muted">Mas o caminho de volta está logo aqui.</p>
      <a
        href={paths.home}
        className="mx-auto rounded-full bg-cocoa px-6 py-3 font-bold text-white hover:bg-deep"
      >
        Voltar ao início
      </a>
    </main>
  );
}
