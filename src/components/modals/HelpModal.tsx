import type { NinhoViewModel } from "../../application/viewModel";
import { link } from "../../components/theme";
import { official } from "../../pni";

export default function HelpModal({ model }: { model: NinhoViewModel }) {
  const { modal } = model;
  if (!modal) return null;
  return (
    <>
      {modal.type === "help" && (
        <div className="grid gap-3 text-sm text-muted">
          <p>
            Use <b>Registrar</b> para salvar uma aplicação, uma medição ou uma consulta. Os
            registros ficam salvos localmente neste navegador.
          </p>
          <p>
            Em caso de dúvidas sobre doses, esquemas especiais ou atrasos, procure a sua unidade de
            saúde.
          </p>
          <a className={link} href={official} target="_blank" rel="noreferrer">
            Consultar fonte oficial do PNI
          </a>
        </div>
      )}
    </>
  );
}
