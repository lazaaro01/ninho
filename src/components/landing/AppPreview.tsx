import { Baby, Icon } from "../../art";
import Clay from "../Clay";

export default function AppPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] rounded-[30px] border border-[#e8d9c3] bg-cream p-3 shadow-[0_16px_50px_#76523912] sm:rotate-[-2deg] sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-line px-1 pb-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-salmon" />
          <span className="h-2 w-2 rounded-full bg-butter" />
          <span className="h-2 w-2 rounded-full bg-aqua" />
        </span>
        <span className="rounded-full bg-paper px-4 py-1 text-[10px] font-semibold text-muted">
          Um pedacinho do seu Ninho
        </span>
        <Icon name="heart" width="14" height="14" className="text-brand" />
      </div>
      <div className="px-1">
        <p className="text-xs font-medium text-muted">
          Bom dia, família <span aria-hidden="true">☀</span>
        </p>
        <p className="mt-1 mb-4 font-display text-2xl font-black">Que bom ter vocês aqui!</p>
        <div className="relative flex min-h-40 items-center justify-between overflow-hidden rounded-[22px] bg-[#00b7b0] px-5 py-4 text-[#103632]">
          <div>
            <p className="font-display text-[32px] leading-tight font-black">Helena</p>
            <span className="mt-1 inline-flex rounded-full bg-cocoa px-3 py-1 text-xs font-bold text-white">
              6 meses de descobertas
            </span>
            <p className="mt-4 text-xs font-semibold">Um mundo inteiro pela frente.</p>
          </div>
          <Clay
            art="baby"
            fallback={<Baby compact />}
            className="-mr-4 h-28 w-28 shrink-0 sm:h-44 sm:w-44"
          />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          {[
            { art: "vial", icon: "syringe", label: "Vacinas", color: "bg-mint" },
            { art: "ruler", icon: "chart", label: "Crescimento", color: "bg-butter" },
            { art: "moon", icon: "moon", label: "Sono", color: "bg-salmon" },
          ].map((item) => (
            <div
              key={item.art}
              className={`grid justify-items-center gap-1 rounded-2xl p-3 ${item.color}`}
            >
              <Clay art={item.art} fallback={<Icon name={item.icon} />} className="h-10 w-10" />
              <span className="text-[11px] font-bold sm:text-xs">{item.label}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-3 rounded-2xl border border-line bg-paper p-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-mint text-brand">
            <Icon name="check" width="18" height="18" />
          </span>
          <span>
            <span className="block text-xs font-bold">Pequenos registros, uma linda história.</span>
            <span className="block text-[11px] text-muted">
              Tudo pertinho, para cuidar com carinho.
            </span>
          </span>
        </div>
      </div>
      <p className="mt-4 text-center text-[10px] text-muted">
        Prévia ilustrativa com dados fictícios.
      </p>
    </div>
  );
}
