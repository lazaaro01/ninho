import type { NinhoViewModel } from "../application/viewModel";
import { Icon } from "../art";
import Calendar from "../components/Calendar";
import Empty from "../components/Empty";
import Heading from "../components/Heading";
import { btn, outline, panel } from "../components/theme";
import { ago, fmt, shift } from "../domain/dates";
import { doses } from "../pni";

export default function UpcomingPage({ model }: { model: NinhoViewModel }) {
  const { child, open, due, overdue, pending, future, next, vaccineRow } = model;
  return (
    <>
      <Heading
        icon="calendar"
        title="Próximas doses"
        text="Planeje a vacinação e veja seus lembretes em um só lugar."
        action={
          <button onClick={() => open("reminder")} className={btn}>
            <Icon name="bell" /> Criar lembrete
          </button>
        }
      />
      <div className="grid items-start gap-5 xl:grid-cols-[1.25fr_1fr]">
        <div className="grid gap-5">
          {!!overdue.length && (
            <section>
              <h2 className="mb-2 font-display text-xl font-black">Atenção às doses atrasadas</h2>
              <p className="mb-3 text-sm text-muted">
                Procure a UBS para conferir como atualizar o calendário.
              </p>
              <div className="grid gap-2">{overdue.map((d) => vaccineRow(d))}</div>
            </section>
          )}
          <section>
            <h2 className="mb-2 font-display text-xl font-black">Doses previstas</h2>
            {next ? (
              <div className="grid gap-2">
                {[...pending, ...future].slice(0, 8).map((d) => (
                  <div key={d.id}>
                    <p className="mb-1 text-sm font-bold text-deep">{ago(due(d))}</p>
                    {vaccineRow(d)}
                  </div>
                ))}
              </div>
            ) : (
              <Empty>Sem doses futuras na projeção.</Empty>
            )}
          </section>
          <section>
            <h2 className="mb-2 font-display text-xl font-black">Seus lembretes simulados</h2>
            {child.reminders.length ? (
              <div className="grid gap-2">
                {child.reminders.map((r) => (
                  <div
                    key={r.id}
                    className={`${panel} flex flex-wrap items-center justify-between gap-2 p-3`}
                  >
                    <div>
                      <b>{doses.find((d) => d.id === r.dose)?.name}</b>
                      <p className="text-sm text-muted">
                        {r.done
                          ? "Concluído"
                          : child.entries[r.dose]
                            ? "Dose aplicada"
                            : `Aviso em ${fmt(r.snooze || shift(r.date, -r.offset))}`}
                      </p>
                    </div>
                    <button onClick={() => open("reminder", r.id)} className={outline}>
                      Editar
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <Empty>Nenhum lembrete criado.</Empty>
            )}
          </section>
        </div>
        <Calendar
          events={[...overdue, ...pending, ...future]
            .map((d) => ({ date: due(d), label: `${d.name} · ${d.dose}` }))
            .concat(
              child.reminders
                .filter((r) => !r.done && !child.entries[r.dose])
                .map((r) => ({
                  date: r.snooze || shift(r.date, -r.offset),
                  label: `Lembrete · ${doses.find((d) => d.id === r.dose)?.name}`,
                })),
            )}
        />
      </div>
    </>
  );
}
