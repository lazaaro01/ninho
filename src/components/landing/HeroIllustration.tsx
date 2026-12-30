import { Baby, Icon } from "../../art";
import Clay from "../Clay";

export default function HeroIllustration() {
  return (
    <div
      className="mx-auto flex w-full max-w-[530px] flex-col gap-5 px-3 py-3 sm:px-6"
      role="img"
      aria-label="Ilustração de um bebê com cartões de exemplo de vacinação e conquistas"
    >
      <div className="flex max-w-full -rotate-3 items-center gap-2.5 self-start rounded-[20px] border border-white bg-cream py-3 pr-4 pl-2 shadow-[0_10px_28px_#674a2520] sm:gap-3 sm:pr-5">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mint">
          <Clay art="vial" fallback={<Icon name="syringe" />} className="h-11 w-11" />
        </span>
        <span className="min-w-0">
          <span className="block text-[11px] font-semibold text-muted">Uma dose de cuidado</span>
          <span className="block font-display text-sm font-black sm:text-base">
            Vacinas organizadas
          </span>
        </span>
        <span className="ml-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white">
          <Icon name="check" width="12" height="12" />
        </span>
      </div>
      <div className="relative isolate w-full">
        <div className="absolute inset-x-6 top-5 bottom-7 -z-10 rounded-t-[48%] rounded-b-[35%] bg-[#ffebba] sm:inset-x-10" />
        <div
          aria-hidden="true"
          className="absolute inset-x-1 top-0 bottom-0 -z-10 rotate-[-12deg] rounded-[46%] border border-dashed border-[#d6c6a3]"
        />
        <span
          aria-hidden="true"
          className="absolute top-5 right-3 rotate-12 text-[36px] leading-none text-[#f5ad38] drop-shadow-[0_3px_0_#d19024] sm:right-7"
        >
          ✦
        </span>
        <span
          aria-hidden="true"
          className="absolute bottom-12 left-2 -rotate-12 text-3xl text-[#009b90] sm:left-6"
        >
          ✦
        </span>
        <span
          aria-hidden="true"
          className="absolute top-24 left-1 h-3 w-3 rounded-full bg-[#ff9b83]"
        />
        <span
          aria-hidden="true"
          className="absolute right-1 bottom-20 h-3 w-3 rounded-full bg-brand"
        />
        <div className="mx-auto grid h-[280px] w-full max-w-[300px] grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] place-items-center sm:h-[340px] sm:max-w-[350px]">
          <Clay
            art="baby"
            fallback={<Baby />}
            className="h-full min-h-0 w-full min-w-0 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] drop-shadow-[0_16px_8px_#9c712129]"
          />
        </div>
      </div>
      <div className="relative left-2 mt-3 flex max-w-[calc(100%-0.5rem)] rotate-3 items-center gap-2.5 self-end rounded-[20px] border border-white bg-cream py-3 pr-4 pl-2 shadow-[0_10px_28px_#674a2520] sm:left-6 sm:mt-4 sm:pr-5 lg:left-10">
        <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-salmon">
          <Clay art="tooth" fallback={<Icon name="tooth" />} className="h-12 w-12" />
        </span>
        <span className="min-w-0">
          <span className="block text-[11px] font-semibold text-muted">
            Um momento para guardar
          </span>
          <span className="block font-display text-sm font-black sm:text-base">
            Primeiro dentinho! <span aria-hidden="true">♡</span>
          </span>
        </span>
      </div>
      <p className="mt-1 text-center font-display text-sm font-bold text-[#806950]">
        cada fase tem seu encanto <span aria-hidden="true">↗</span>
      </p>
    </div>
  );
}
