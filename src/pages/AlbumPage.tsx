import type { NinhoViewModel } from "../application/viewModel";
import { Icon } from "../art";
import Clay from "../components/Clay";
import Heading from "../components/Heading";
import { artwork, btn, milestones } from "../components/theme";
import Tile from "../components/Tile";
import { fmt } from "../domain/dates";

export default function AlbumPage({ model }: { model: NinhoViewModel }) {
  const { child, open } = model;
  return (
    <>
      <Heading
        icon="album"
        title="Álbum de conquistas"
        text="Um cantinho para guardar os primeiros grandes momentos."
        action={
          <button className={btn} onClick={() => open("memory")}>
            <Icon name="plus" /> Nova conquista
          </button>
        }
      />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {[
          ...child.memories,
          ...milestones
            .filter((m) => !child.memories.some((x) => x.icon === m.icon))
            .map((m) => ({ ...m, id: m.icon, date: "", notes: "" })),
        ].map((m) => (
          <button
            className={`group flex min-h-40 min-w-0 flex-col items-center justify-center gap-2 rounded-[23px] p-3 text-center shadow-card transition-transform hover:-translate-y-0.5 ${m.icon === "tooth" ? "bg-butter" : m.icon === "cake" ? "bg-salmon" : "bg-aqua"}`}
            key={m.id}
            onClick={() => open("memory", m.id)}
          >
            {artwork[m.icon] ? (
              <Clay art={artwork[m.icon]} fallback={<Icon name={m.icon} />} className="h-20 w-20" />
            ) : (
              <Tile icon={m.icon} color="bg-cream" size="h-20 w-20" />
            )}
            <span className="min-w-0 [overflow-wrap:anywhere]">
              <b className="block font-display text-lg leading-tight font-black">{m.title}</b>
              <span className="mt-1 block text-sm text-muted">
                {m.date ? fmt(m.date) : "Adicionar este momento"}
              </span>
              {m.notes && <span className="block text-sm text-muted">{m.notes}</span>}
            </span>
          </button>
        ))}
      </div>
    </>
  );
}
