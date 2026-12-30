import type { NinhoViewModel } from "../application/viewModel";
import { Icon } from "../art";
import Empty from "../components/Empty";
import Heading from "../components/Heading";
import { btn, outline, panel } from "../components/theme";
import { ageTitle, fmt, today } from "../domain/dates";
import { doses } from "../pni";

export default function ExportPage({ model }: { model: NinhoViewModel }) {
  const { child, status, history, share } = model;
  return (
    <>
      <div className="print:hidden">
        <Heading
          icon="file"
          title="Exportar caderneta"
          text="Revise os registros antes de salvar ou compartilhar."
          action={
            <div className="flex flex-wrap gap-2">
              <button onClick={share} className={outline}>
                Compartilhar histórico
              </button>
              <button onClick={() => window.print()} className={btn}>
                <Icon name="file" /> Gerar PDF
              </button>
            </div>
          }
        />
        <p className="mb-3 text-sm text-muted">
          Na janela de impressão, escolha “Salvar como PDF”.
        </p>
      </div>
      <article className={`${panel} p-5 sm:p-8 print:border-0 print:p-3 print:shadow-none`}>
        <p className="text-sm font-bold tracking-widest text-deep">NINHO · RELATÓRIO DIGITAL</p>
        <h1 className="mt-1 font-display text-3xl font-black">{child.name}</h1>
        <p className="mt-1 text-sm">
          Nascimento: {fmt(child.birth)} · Emissão: {fmt(today())}
        </p>
        <p className="my-4 rounded-xl bg-mint p-3 text-sm">
          Este documento reúne registros digitais informados pelo responsável e não substitui a
          documentação oficial de vacinação.
        </p>
        <h2 className="mb-2 font-display text-xl font-black">Doses aplicadas</h2>
        {history.length ? (
          <ol className="divide-y divide-line">
            {history.map((d) => {
              const e = child.entries[d.id];
              return (
                <li key={d.id} className="break-inside-avoid py-3">
                  <b>
                    {d.name} · {d.dose}
                  </b>
                  <p className="text-sm text-muted">
                    {[fmt(e.date), e.place, e.professional].filter(Boolean).join(" · ")}
                  </p>
                  {e.notes && <p className="text-sm text-muted">{e.notes}</p>}
                </li>
              );
            })}
          </ol>
        ) : (
          <Empty>Ainda não há aplicações registradas.</Empty>
        )}
        <h2 className="mt-5 mb-2 font-display text-xl font-black">
          Calendário de referência · PNI 2026
        </h2>
        <ul className="grid gap-1">
          {doses.map((d) => (
            <li key={d.id} className="break-inside-avoid text-sm">
              <b>{d.name}</b> · {d.dose} · {ageTitle(d.age)} · {status(d)}
            </li>
          ))}
        </ul>
      </article>
    </>
  );
}
