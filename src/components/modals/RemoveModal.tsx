import type { NinhoViewModel } from "../../application/viewModel";
import { buttonBase, outline } from "../../components/theme";

export default function RemoveModal({ model }: { model: NinhoViewModel }) {
  const { children, setChildren, setActive, modal, setPeriod, setKind, close, saved, formChild } =
    model;
  if (!modal) return null;
  return (
    <>
      {modal.type === "remove" && (
        <div className="grid gap-3">
          <p className="text-sm text-muted">
            Os registros de {formChild?.name} serão removidos deste navegador. Esta ação não pode
            ser desfeita.
          </p>
          <button className={outline} onClick={close}>
            Cancelar
          </button>
          <button
            className={`${buttonBase} bg-[#963f35] text-white hover:bg-[#763025]`}
            onClick={() => {
              const remaining = children.filter((c) => c.id !== modal.id);
              if (!remaining.length) return;
              setChildren(remaining);
              setActive(remaining[0].id);
              setKind("");
              setPeriod("");
              saved("Perfil removido.");
            }}
          >
            Excluir perfil e registros
          </button>
        </div>
      )}
    </>
  );
}
