import type { NinhoViewModel } from "../../application/viewModel";
import Tag from "../../components/Tag";
import { btn, link, outline } from "../../components/theme";
import { ageTitle, fmt } from "../../domain/dates";

export default function DetailsModal({ model }: { model: NinhoViewModel }) {
  const { modal, child, open, due, status, history, chosenDose } = model;
  if (!modal) return null;
  return (
    <>
      {modal.type === "details" &&
        chosenDose &&
        (() => {
          const d = chosenDose,
            e = child.entries[d.id],
            other = history.filter((v) => v.name === d.name && v.id !== d.id),
            reminder = child.reminders.find((r) => r.dose === d.id && !r.done);
          return (
            <div className="grid gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <Tag status={status(d)} />
                <span className="text-sm font-bold">
                  {d.dose} · {ageTitle(d.age)}
                </span>
              </div>
              <p className="text-sm text-muted">{d.description}</p>
              <p className="text-sm">
                <b>{d.condition ? "Indicação: " : "Data de referência: "}</b>
                {d.condition || fmt(due(d))}
              </p>
              {d.note && (
                <p className="rounded-xl bg-[#fff0db] p-3 text-sm text-[#674b27]">{d.note}</p>
              )}
              {e && (
                <section className="rounded-xl bg-mint p-4 text-sm">
                  <h3 className="mb-1 font-bold">Aplicação registrada</h3>
                  <p>
                    {fmt(e.date)}
                    {e.place && ` · ${e.place}`}
                  </p>
                  {e.professional && <p>Profissional: {e.professional}</p>}
                  {e.notes && <p>Observações: {e.notes}</p>}
                  {e.proof && (
                    <a href={e.proof} download="comprovante" className={link}>
                      Baixar foto do comprovante
                    </a>
                  )}
                </section>
              )}
              {!!other.length && (
                <section className="text-sm">
                  <h3 className="font-bold">Histórico desta vacina</h3>
                  {other.map((v) => (
                    <button
                      className={`${link} block`}
                      key={v.id}
                      onClick={() => open("details", v.id)}
                    >
                      {v.dose} · {fmt(child.entries[v.id].date)}
                    </button>
                  ))}
                </section>
              )}
              <div className="flex flex-wrap gap-2">
                <button className={btn} onClick={() => open("record", d.id)}>
                  {e ? "Editar aplicação" : "Registrar aplicação"}
                </button>
                {!e && !d.condition && (
                  <button
                    className={outline}
                    onClick={() => open("reminder", reminder?.id || d.id)}
                  >
                    {reminder ? "Editar lembrete" : "Criar lembrete"}
                  </button>
                )}
              </div>
            </div>
          );
        })()}
    </>
  );
}
