import type { NinhoViewModel } from "../../application/viewModel";
import Field from "../../components/Field";
import Note from "../../components/Note";
import { milestones } from "../../components/theme";
import { uid } from "../../domain/children";
import { today } from "../../domain/dates";

export default function MemoryModal({ model }: { model: NinhoViewModel }) {
  const { modal, child, edit, saved, submit, str, saveButton } = model;
  if (!modal) return null;
  return (
    <>
      {modal.type === "memory" &&
        (() => {
          const m = child.memories.find((x) => x.id === modal.id),
            preset = milestones.find((x) => x.icon === modal.id);
          return (
            <form
              className="grid gap-3"
              onSubmit={submit((d) => {
                const title = str(d, "title");
                if (!title) throw Error("Informe o nome da conquista.");
                const entry = {
                  id: m?.id || uid(),
                  title,
                  icon: m?.icon || preset?.icon || "star",
                  date: str(d, "date"),
                  notes: str(d, "notes"),
                };
                edit((c) => ({
                  ...c,
                  memories: [...c.memories.filter((x) => x.id !== entry.id), entry],
                }));
                saved("Conquista guardada no álbum.");
              })}
            >
              <Field name="title" label="Conquista" value={m?.title || preset?.title} required />
              <Field
                name="date"
                label="Data"
                type="date"
                value={m?.date || today()}
                min={child.birth}
                max={today()}
                required
              />
              <Note value={m?.notes} />
              {saveButton("Guardar lembrança")}
            </form>
          );
        })()}
    </>
  );
}
