import { Guardian, Icon, Nest } from "./art";
import Clay from "./components/Clay";
import NinhoModals from "./components/NinhoModals";
import Photo from "./components/Photo";
import { artwork, btn, colors, nav, themes, toastStyle } from "./components/theme";
import Tile from "./components/Tile";
import { age, short } from "./domain/dates";
import type { Page } from "./domain/types";
import useNinho from "./hooks/useNinho";
import AlbumPage from "./pages/AlbumPage";
import ExportPage from "./pages/ExportPage";
import GrowthPage from "./pages/GrowthPage";
import HistoryPage from "./pages/HistoryPage";
import HomePage from "./pages/HomePage";
import MorePage from "./pages/MorePage";
import ProfilePage from "./pages/ProfilePage";
import SleepPage from "./pages/SleepPage";
import UpcomingPage from "./pages/UpcomingPage";
import VaccinesPage from "./pages/VaccinesPage";
import VisitsPage from "./pages/VisitsPage";

export default function App() {
  const controller = useNinho();
  const {
    children,
    name,
    storageError,
    page,
    toast,
    setFilter,
    main,
    child,
    go,
    open,
    alertCount,
    selectChild,
  } = controller;
  const brand = (
    <>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#008078] shadow-card">
        <Nest />
      </span>
      <span>
        <span className="block font-display text-[25px] leading-[.95] font-black tracking-[.025em]">
          NINHO
        </span>
        <span className="mt-1 block text-sm leading-none font-bold text-muted">
          Caderneta digital
        </span>
      </span>
    </>
  );
  const sideItem = (n: (typeof nav)[number]) => {
    const selected = page === n.page;
    return (
      <button
        key={n.page}
        onClick={() => go(n.page)}
        aria-current={selected ? "page" : undefined}
        className={`group flex min-h-11 w-full items-center gap-2.5 rounded-full px-2 text-left text-sm font-bold transition-colors ${selected ? "bg-aqua text-ink" : "text-muted hover:bg-mint hover:text-ink"}`}
      >
        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${selected ? "bg-cocoa text-white" : `${themes[n.icon] || "bg-paper"} text-ink`}`}
        >
          {artwork[n.icon] && !selected ? (
            <Clay
              art={artwork[n.icon]}
              fallback={<Icon name={n.icon} width="17" height="17" />}
              className="h-[23px] w-[23px]"
            />
          ) : (
            <Icon name={n.icon} width="16" height="16" />
          )}
        </span>
        {n.name}
      </button>
    );
  };
  const switcher = (
    <label className="flex min-h-11 max-w-full items-center gap-2 rounded-full border border-line bg-cream px-3 text-sm font-bold text-ink shadow-card">
      <Icon name="user" width="17" height="17" className="shrink-0 text-brand" />
      <span className="sr-only">Alternar criança</span>
      <select
        value={child.id}
        onChange={(e) => selectChild(e.target.value)}
        className="min-w-0 max-w-[155px] bg-cream py-2"
      >
        {children.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
    </label>
  );

  const model = { ...controller, switcher };

  return (
    <div className="min-h-screen lg:pl-[237px] print:pl-0">
      <aside className="fixed inset-y-0 left-0 hidden w-[237px] flex-col overflow-y-auto border-r border-line bg-cream px-4 py-6 lg:flex print:hidden">
        <button
          aria-label="NINHO — Início"
          onClick={() => go("home")}
          className="mb-6 flex min-h-11 shrink-0 items-center gap-3 rounded-full px-2 text-left hover:bg-paper"
        >
          {brand}
        </button>
        <button
          onClick={() => go("profile")}
          aria-current={page === "profile" ? "page" : undefined}
          className="mb-5 flex min-h-[70px] shrink-0 items-center gap-2.5 rounded-[20px] bg-linear-to-br from-[#00bdb7] to-[#00a9a8] p-2.5 text-left text-[#102c2c] shadow-card hover:brightness-95"
        >
          <Photo key={child.id + child.photo} child={child} />
          <span className="min-w-0 flex-1">
            <b className="block truncate font-display text-[19px] leading-tight font-black">
              {short(child.name)}
            </b>
            <span className="text-sm font-semibold">{age(child.birth)}</span>
          </span>
          <Icon name="right" width="16" height="16" className="shrink-0" />
        </button>
        <nav aria-label="Navegação principal" className="space-y-4">
          <div className="grid gap-0.5">
            <p className="mb-1 px-2.5 text-sm font-bold text-muted">Principal</p>
            {nav.slice(0, 4).map(sideItem)}
          </div>
          <div className="grid gap-0.5">
            <p className="mb-1 px-2.5 text-sm font-bold text-muted">Cuidados</p>
            {nav.slice(4, 8).map(sideItem)}
          </div>
          <div className="border-t border-line pt-2">{nav.slice(8).map(sideItem)}</div>
        </nav>
        <div className="mt-auto pt-5">
          <button
            onClick={() => open("actions")}
            className={`${btn} w-full`}
            aria-label="Abrir opções de registro"
          >
            <Icon name="plus" width="18" height="18" /> Registrar
          </button>
        </div>
      </aside>

      {page !== "home" && (
        <header className="border-b border-line bg-paper print:hidden">
          <div className="mx-auto flex min-h-[73px] max-w-[1344px] items-center justify-between gap-3 px-4 sm:px-7 lg:px-9">
            <button
              aria-label="NINHO — Início"
              onClick={() => go("home")}
              className="flex items-center gap-2 text-left lg:hidden"
            >
              {brand}
            </button>
            <div className="hidden items-center gap-2 text-sm font-bold text-muted lg:flex">
              <Tile icon="heart" color={colors.coral} size="h-8 w-8" /> Espaço da família
            </div>
            <div className="flex items-center gap-2.5 sm:gap-4">
              <button
                aria-label={`Notificações${alertCount ? `: ${alertCount} novas` : ""}`}
                onClick={() => open("notifications")}
                className="relative grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-ink shadow-card hover:bg-mint"
              >
                <Icon name="bell" width="20" height="20" />
                {alertCount > 0 && (
                  <span className="absolute top-2 right-2 h-2.5 w-2.5 rounded-full bg-[#ed6658] ring-2 ring-white" />
                )}
              </button>
              <button
                onClick={() => go("more")}
                className="flex min-h-11 min-w-11 items-center gap-2 rounded-full text-sm font-bold hover:bg-mint sm:pr-2"
                aria-label={`Configurações de ${name}`}
              >
                <span className="grid h-11 w-11 shrink-0 place-items-end overflow-hidden rounded-full bg-[#ffd8c4]">
                  <Clay art="guardian" fallback={<Guardian />} className="h-[93%] w-full" />
                </span>
                <span className="hidden sm:block">{short(name)}</span>
                <Icon name="down" width="15" height="15" className="hidden text-muted sm:block" />
              </button>
            </div>
          </div>
        </header>
      )}

      {storageError && (
        <p
          role="alert"
          className="mx-auto max-w-3xl rounded-2xl border border-line bg-salmon p-4 text-sm print:hidden"
        >
          {storageError}
        </p>
      )}
      <main
        ref={main}
        tabIndex={-1}
        className="mx-auto max-w-[1344px] px-4 pt-6 pb-28 outline-none sm:px-7 lg:px-9 lg:pt-7 lg:pb-10 print:max-w-none print:p-0"
      >
        {page === "home" && <HomePage model={model} />}

        {page === "vaccines" && <VaccinesPage model={model} />}

        {page === "upcoming" && <UpcomingPage model={model} />}

        {page === "history" && <HistoryPage model={model} />}

        {page === "growth" && <GrowthPage model={model} />}

        {page === "sleep" && <SleepPage model={model} />}

        {page === "visits" && <VisitsPage model={model} />}

        {page === "album" && <AlbumPage model={model} />}

        {page === "profile" && <ProfilePage model={model} />}

        {page === "more" && <MorePage model={model} />}

        {page === "export" && <ExportPage model={model} />}
      </main>

      <nav
        className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-[#efe3d7] bg-[#fffdf8] px-1 pt-1 pb-[max(4px,env(safe-area-inset-bottom))] shadow-[0_-2px_12px_#25393710] lg:hidden print:hidden"
        aria-label="Navegação inferior"
      >
        {[
          { to: "home", icon: "home", label: "Início" },
          { to: "vaccines", icon: "syringe", label: "Vacinas" },
          { to: "register", icon: "plus", label: "Registrar" },
          { to: "album", icon: "album", label: "Álbum" },
          { to: "more", icon: "more", label: "Mais" },
        ].map((n) => {
          const selected =
            page === n.to || (n.to === "more" && !["home", "vaccines", "album"].includes(page));
          return (
            <button
              key={n.to}
              onClick={() => {
                if (n.to === "register") open("actions");
                else {
                  if (n.to === "vaccines") setFilter("Todas");
                  go(n.to as Page);
                }
              }}
              aria-current={selected ? "page" : undefined}
              className={`flex min-h-[59px] flex-col items-center justify-center gap-0.5 rounded-xl text-sm font-bold ${selected ? "text-ink" : "text-muted hover:bg-paper"}`}
            >
              <span
                className={`grid h-8 w-8 place-items-center rounded-full ${selected ? "bg-[#25201c] text-white" : n.to === "register" ? "bg-[#c8f1ea] text-deep" : ""}`}
              >
                <Icon name={n.icon} width="19" height="19" />
              </span>
              {n.label}
            </button>
          );
        })}
      </nav>
      {toast && (
        <p role="status" className={toastStyle}>
          {toast}
        </p>
      )}

      <NinhoModals model={model} />
    </div>
  );
}
