import type { NinhoViewModel } from "../../application/viewModel";
import { Icon } from "../../art";
import { colors, outline } from "../../components/theme";
import Tile from "../../components/Tile";
import type { Modal } from "../../domain/types";

export default function ActionsModal({ model }: { model: NinhoViewModel }) {
  const { modal, open } = model;
  if (!modal) return null;
  return (
    <>
      {modal.type === "actions" && (
        <div className="grid gap-2">
          {[
            { t: "record", label: "Registrar vacina", icon: "syringe", color: colors.mint },
            { t: "reading", label: "Registrar peso e altura", icon: "scale", color: colors.coral },
            { t: "visit", label: "Registrar consulta", icon: "brief", color: colors.gold },
          ].map((x) => (
            <button
              key={x.t}
              onClick={() => open(x.t as Modal["type"])}
              className={`${outline} justify-start`}
            >
              <Tile icon={x.icon} color={x.color} size="w-9 h-9" />
              {x.label}
              <Icon name="right" className="ml-auto" width="16" />
            </button>
          ))}
        </div>
      )}
    </>
  );
}
