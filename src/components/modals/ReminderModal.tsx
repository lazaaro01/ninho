import type { NinhoViewModel } from "../../application/viewModel";
import Field from "../../components/Field";
import { field, outline } from "../../components/theme";
import { uid } from "../../domain/children";
import { ageTitle, shift, today } from "../../domain/dates";
import { doses } from "../../pni";

export default function ReminderModal({ model }: { model: NinhoViewModel }) {
  const { modal, child, edit, saved, due, chosenDose, currentReminder, submit, str, saveButton } =
    model;
  if (!modal) return null;
  return (
    <>
      {modal.type === "reminder" && (
        <form
          className="grid gap-3"
          onSubmit={submit((d) => {
            const dose = str(d, "dose"),
              v = doses.find((x) => x.id === dose);
            if (!v) throw Error("Selecione uma dose.");
            const r = {
              id: currentReminder?.id || uid(),
              dose,
              date: str(d, "date") || due(v),
              offset: Number(str(d, "offset")),
              done: false,
            };
            edit((c) => ({ ...c, reminders: [...c.reminders.filter((x) => x.id !== r.id), r] }));
            saved("Lembrete salvo no app.");
          })}
        >
          <label className="grid gap-1.5 text-sm font-bold">
            Vacina
            <select
              name="dose"
              className={field}
              required
              defaultValue={currentReminder?.dose || chosenDose?.id || ""}
            >
              <option value="">Selecione a vacina</option>
              {doses
                .filter(
                  (v) => (v.id === currentReminder?.dose || !child.entries[v.id]) && !v.condition,
                )
                .map((v) => (
                  <option value={v.id} key={v.id}>
                    {v.name} · {v.dose} · {ageTitle(v.age)}
                  </option>
                ))}
            </select>
          </label>
          <Field
            name="date"
            label="Data prevista (opcional, padrão do calendário)"
            type="date"
            value={currentReminder?.date}
          />
          <label className="grid gap-1.5 text-sm font-bold">
            Quando avisar
            <select name="offset" defaultValue={currentReminder?.offset ?? 7} className={field}>
              <option value="7">7 dias antes</option>
              <option value="3">3 dias antes</option>
              <option value="0">No dia da vacinação</option>
            </select>
          </label>
          <p className="text-sm text-muted">
            Os avisos são simulados dentro do Ninho. Não enviamos notificações ao dispositivo.
          </p>
          {saveButton("Salvar lembrete")}
          {currentReminder && (
            <div className="flex flex-wrap gap-2">
              {!currentReminder.done && (
                <>
                  <button
                    type="button"
                    className={outline}
                    onClick={() => {
                      edit((c) => ({
                        ...c,
                        reminders: c.reminders.map((r) =>
                          r.id === currentReminder.id ? { ...r, done: true } : r,
                        ),
                      }));
                      saved("Lembrete concluído.");
                    }}
                  >
                    Concluir
                  </button>
                  <button
                    type="button"
                    className={outline}
                    onClick={() => {
                      edit((c) => ({
                        ...c,
                        reminders: c.reminders.map((r) =>
                          r.id === currentReminder.id ? { ...r, snooze: shift(today(), 1) } : r,
                        ),
                      }));
                      saved("Lembrete adiado até amanhã.");
                    }}
                  >
                    Adiar até amanhã
                  </button>
                </>
              )}
            </div>
          )}
        </form>
      )}
    </>
  );
}
