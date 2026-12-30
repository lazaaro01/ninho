import type { NinhoViewModel } from "../application/viewModel";
import { Baby, Guardian, Icon } from "../art";
import Clay from "../components/Clay";
import Photo from "../components/Photo";
import { colors, link, milestones, panel } from "../components/theme";
import { age, ageTitle, ago, fmt, num, short } from "../domain/dates";
import type { Page } from "../domain/types";

export default function HomePage({ model }: { model: NinhoViewModel }) {
  const {
    children,
    name,
    setFilter,
    child,
    go,
    open,
    due,
    overdue,
    pending,
    applied,
    ageDoses,
    progress,
    next,
    nextReminder,
    latest,
    alertCount,
    switcher,
  } = model;
  return (
    <div className="mx-auto max-w-[530px] lg:max-w-[1120px]">
      <header className="mb-6 flex items-center justify-between gap-3 sm:mb-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            onClick={() => go("more")}
            className="grid h-14 w-14 shrink-0 place-items-end overflow-hidden rounded-full bg-[#ffd8c4] sm:h-[66px] sm:w-[66px]"
            aria-label={`Configurações de ${name}`}
          >
            <Clay art="guardian" fallback={<Guardian />} className="h-[93%] w-full" />
          </button>
          <div>
            <p className="text-sm font-bold text-[#615751]">Bom dia,</p>
            <h1 className="break-all font-display text-[30px] leading-[1.04] font-black tracking-[-.04em] sm:text-[38px]">
              {short(name)}
            </h1>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          {children.length > 1 && <div className="hidden sm:block">{switcher}</div>}
          <button
            aria-label={`Notificações${alertCount ? `: ${alertCount} novas` : ""}`}
            onClick={() => open("notifications")}
            className="relative grid h-[48px] w-[48px] place-items-center rounded-full border border-[#eee5d8] bg-white shadow-card hover:bg-mint"
          >
            <Icon name="bell" width="21" height="21" />
            {alertCount > 0 && (
              <span className="absolute top-2 right-2 h-2.5 w-2.5 rounded-full bg-[#ed6658] ring-2 ring-white" />
            )}
          </button>
        </div>
      </header>

      <div className="grid gap-4 lg:grid-cols-[1.22fr_1fr] lg:gap-6">
        <section
          aria-label="Perfil da criança"
          className="flex flex-col justify-between gap-2 rounded-[26px] bg-linear-to-br from-[#00bdb7] to-[#00a9a8] p-3 shadow-[0_9px_24px_#009c9620] sm:p-4 lg:col-start-1 lg:row-start-1"
        >
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] items-center gap-1">
            <div className="min-w-0 pl-1 sm:pl-2">
              <button
                onClick={() => go("profile")}
                className="flex min-h-11 max-w-full items-center gap-1.5 text-left text-[#102c2c] transition-colors hover:text-black"
                aria-label={`Ver perfil de ${child.name}`}
              >
                <h2 className="font-display text-[33px] leading-[.98] font-black tracking-[-.04em] [overflow-wrap:anywhere] sm:text-[47px]">
                  {short(child.name)}
                </h2>
                <Icon name="right" width="17" height="17" className="shrink-0" />
              </button>
              <p className="mt-1 inline-flex rounded-full bg-[#162521] px-3 py-1 text-sm font-bold leading-tight text-white">
                {age(child.birth)}
              </p>
              {children.length > 1 && <div className="mt-2 sm:hidden">{switcher}</div>}
            </div>
            <div className="pointer-events-none relative isolate grid h-[137px] min-w-0 place-items-center sm:h-[169px] lg:h-[186px]">
              <span
                aria-hidden="true"
                className="absolute top-[38%] right-0 -z-10 rotate-12 text-[26px] leading-none text-[#ffdb60] drop-shadow-[0_3px_0_#cf8b28] sm:right-[8%] sm:text-[34px]"
              >
                ★
              </span>
              <span
                aria-hidden="true"
                className="absolute bottom-[21%] left-0 -z-10 -rotate-12 text-[20px] leading-none text-[#ffe482] drop-shadow-[0_2px_0_#cf8b28] sm:left-[8%] sm:text-[26px]"
              >
                ★
              </span>
              {child.photo ? (
                <Photo key={child.photo} child={child} square />
              ) : (
                <Clay
                  art="baby"
                  fallback={<Baby compact />}
                  className="absolute inset-x-3 inset-y-0 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] drop-shadow-[0_4px_3px_#00676045]"
                />
              )}
            </div>
          </div>
          <div className="grid grid-cols-3 divide-x divide-[#7cccca] rounded-[17px] bg-[#c0f4ef] px-1 py-2 text-center text-[#14302e] sm:py-2.5">
            <div className="min-w-0">
              <span className="block text-sm leading-tight font-semibold">Peso</span>
              <b className="font-display text-lg leading-tight font-black sm:text-[21px]">
                {latest ? `${num(latest.weight)} kg` : "—"}
              </b>
            </div>
            <div className="min-w-0">
              <span className="block text-sm leading-tight font-semibold">Altura</span>
              <b className="font-display text-lg leading-tight font-black sm:text-[21px]">
                {latest ? `${num(latest.height)} cm` : "—"}
              </b>
            </div>
            <div className="min-w-0">
              <span className="block text-sm leading-tight font-semibold">Doses</span>
              <b className="font-display text-lg leading-tight font-black sm:text-[21px]">
                {ageDoses.filter((d) => child.entries[d.id]).length} de {ageDoses.length}
              </b>
            </div>
          </div>
        </section>

        <nav
          aria-label="Acesso rápido"
          className="grid grid-cols-4 gap-1 py-0.5 lg:col-start-1 lg:row-start-2 lg:py-1"
        >
          {[
            { art: "vial", name: "Vacinas", icon: "syringe", to: "vaccines" },
            { art: "ruler", name: "Crescimento", icon: "ruler", to: "growth" },
            { art: "moon", name: "Sono", icon: "moon", to: "sleep" },
            { art: "stethoscope", name: "Consultas", icon: "brief", to: "visits" },
          ].map((x) => (
            <button
              key={x.to}
              onClick={() => {
                setFilter("Todas");
                go(x.to as Page);
              }}
              className="group flex min-w-0 flex-col items-center gap-1.5 rounded-xl text-center text-sm font-bold"
            >
              <span className="grid h-[58px] w-[58px] place-items-center rounded-full border border-[#f1e8dd] bg-[#fffefa] shadow-[0_4px_10px_#97735316] transition-transform group-hover:-translate-y-1 lg:h-[73px] lg:w-[73px]">
                <Clay
                  art={x.art}
                  fallback={<Icon name={x.icon} />}
                  className="h-10 w-10 lg:h-[47px] lg:w-[47px]"
                />
              </span>
              <span>
                {x.name === "Crescimento" ? (
                  <>
                    <span className="min-[365px]:hidden">Crescer</span>
                    <span className="hidden min-[365px]:inline">Crescimento</span>
                  </>
                ) : (
                  x.name
                )}
              </span>
            </button>
          ))}
        </nav>

        <section className="relative isolate flex min-h-[151px] flex-col justify-center overflow-hidden rounded-[24px] bg-linear-to-br from-[#ff9783] to-[#ff7968] px-4 py-3 text-[#2e1714] shadow-[0_6px_16px_#a7423024] sm:px-5 lg:col-start-2 lg:row-start-1 lg:p-5">
          {next && (
            <Clay
              art="syringe"
              fallback={<Icon name="syringe" width="68" height="68" />}
              className="pointer-events-none absolute right-3 bottom-2 -z-10 h-[67px] w-[75px] drop-shadow-[0_6px_4px_#a3393150] sm:right-5 sm:h-[104px] sm:w-[119px] lg:right-4 lg:bottom-4 lg:h-[124px] lg:w-[129px]"
            />
          )}
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
            <h2 className="font-display text-[24px] leading-tight font-black tracking-[-.03em] sm:text-[31px]">
              Próxima vacina
            </h2>
            {next && (
              <span className="rounded-full bg-[#fff4e9] px-2.5 py-1 text-sm leading-tight font-bold">
                {ago(due(next))}
              </span>
            )}
          </div>
          {next ? (
            <>
              <button
                onClick={() => open("details", next.id)}
                className="mt-1 flex min-h-11 w-fit max-w-[77%] flex-col items-start justify-center rounded-lg text-left hover:underline"
              >
                <span className="flex flex-wrap items-baseline gap-x-1 text-sm leading-tight font-bold sm:text-base">
                  {next.name}, {next.dose}
                  <Icon name="right" width="15" height="15" className="self-center" />
                </span>
                <span className="text-sm leading-tight">
                  {fmt(due(next), { weekday: "short", day: "numeric", month: "short" })} ·{" "}
                  {ageTitle(next.age)}
                </span>
              </button>
              <button
                onClick={() => open("reminder", nextReminder?.id || next.id)}
                className="mt-1 flex min-h-11 w-fit items-center gap-1.5 rounded-full bg-[#25201c] px-3.5 text-sm font-bold text-white hover:bg-[#472c25]"
              >
                <Icon name="bell" width="15" height="15" />
                {nextReminder ? "Editar lembrete" : "Marcar lembrete"}
              </button>
            </>
          ) : (
            <p className="mt-2 text-sm font-semibold">
              Sem próximas doses na projeção do calendário.
            </p>
          )}
        </section>

        <section className="lg:col-start-1 lg:row-start-3">
          <div className="mb-1 flex items-center justify-between gap-2">
            <h2 className="font-display text-[24px] font-black tracking-[-.025em] sm:text-[28px]">
              Conquistas
            </h2>
            <button onClick={() => go("album")} className={link}>
              Ver álbum <Icon name="right" width="16" height="16" />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {[
              { ...milestones[0], label: "Primeiro dente", art: "tooth", paint: "bg-[#ffe5a0]" },
              { ...milestones[1], label: "Passinhos", art: "baby", paint: "bg-[#b7eee5]" },
              { ...milestones[2], label: "Aniversário", art: "cake", paint: "bg-[#ffd7cd]" },
            ].map((m) => {
              const has = child.memories.find((x) => x.icon === m.icon);
              return (
                <button
                  key={m.icon}
                  onClick={() => open("memory", has?.id || m.icon)}
                  className={`group flex min-h-[103px] min-w-0 flex-col items-center justify-center gap-1 rounded-[18px] px-1.5 py-2 text-center text-sm leading-tight font-bold shadow-[0_3px_10px_#81593e14] sm:min-h-32 ${m.paint}`}
                >
                  <Clay
                    art={m.art}
                    fallback={<Icon name={m.icon} />}
                    className="h-13 w-15 transition-transform group-hover:-translate-y-1 sm:h-[70px] sm:w-[77px]"
                  />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section
          className={`${panel} p-4 sm:p-6 lg:col-start-2 lg:row-span-2 lg:row-start-2 lg:self-start`}
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-x-2">
            <h2 className="font-display text-[21px] font-black">Resumo da vacinação</h2>
            <button className={link} onClick={() => go("vaccines")}>
              Ver caderneta <Icon name="right" width="16" height="16" />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {[
              {
                value: applied.length,
                label: "Aplicadas",
                icon: "check",
                color: colors.mint,
                to: "Aplicada",
              },
              {
                value: overdue.length,
                label: "Pendentes da idade",
                icon: "alert",
                color: colors.gold,
                to: "Atrasada",
              },
              {
                value: pending.length,
                label: "Próximas doses",
                icon: "calendar",
                color: colors.blue,
                to: "Próxima",
              },
            ].map((x) => (
              <button
                key={x.label}
                onClick={() => {
                  setFilter(x.to);
                  go("vaccines");
                }}
                className={`flex min-w-0 flex-col items-start rounded-2xl p-2.5 text-left hover:brightness-95 sm:p-3 ${x.color}`}
              >
                <Icon name={x.icon} width="17" height="17" />
                <strong className="mt-1 font-display text-[26px] leading-none font-black">
                  {x.value}
                </strong>
                <span className="mt-1 text-sm leading-tight font-bold">{x.label}</span>
              </button>
            ))}
          </div>
          <div className="mt-4 flex justify-between gap-2 text-sm font-bold">
            <span>Acompanhamento por idade</span>
            <span className="text-deep">{progress}%</span>
          </div>
          <div
            className="mt-2 h-2 overflow-hidden rounded-full bg-[#e6eee8]"
            role="progressbar"
            aria-label="Acompanhamento por idade"
            aria-valuenow={progress}
          >
            <div
              className="h-full rounded-full bg-[#389d89] transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
