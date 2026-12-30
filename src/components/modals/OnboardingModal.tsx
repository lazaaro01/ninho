import type { NinhoViewModel } from "../../application/viewModel";
import { Baby } from "../../art";
import Clay from "../../components/Clay";
import { btn, colors, outline, themes } from "../../components/theme";
import Tile from "../../components/Tile";

export default function OnboardingModal({ model }: { model: NinhoViewModel }) {
  const { modal, go, open } = model;
  if (!modal) return null;
  return (
    <>
      {modal.type === "onboarding" && (
        <div className="grid gap-3">
          <div className="grid place-items-center rounded-[22px] bg-aqua py-2">
            <Clay art="baby" fallback={<Baby />} className="h-28 w-40" />
          </div>
          {[
            { icon: "syringe", label: "Tenha todas as vacinas organizadas" },
            { icon: "bell", label: "Receba lembretes simulados das próximas doses" },
            { icon: "chart", label: "Acompanhe o desenvolvimento da criança" },
            { icon: "clock", label: "Consulte o histórico quando precisar" },
          ].map((x) => (
            <div key={x.icon} className="flex items-center gap-3 text-sm font-bold">
              <Tile icon={x.icon} color={themes[x.icon] || colors.coral} />
              {x.label}
            </div>
          ))}
          <button className={btn} onClick={() => open("child")}>
            Cadastrar uma criança
          </button>
          <button className={outline} onClick={() => go("home")}>
            Explorar com dados fictícios
          </button>
        </div>
      )}
    </>
  );
}
