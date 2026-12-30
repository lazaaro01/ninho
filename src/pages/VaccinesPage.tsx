import type { NinhoViewModel } from "../application/viewModel";
import { Icon } from "../art";
import Empty from "../components/Empty";
import Heading from "../components/Heading";
import { btn, chipActive, outline } from "../components/theme";
import { ageTitle, short } from "../domain/dates";
import { doses, official } from "../pni";

export default function VaccinesPage({ model }: { model: NinhoViewModel }) {
  const { filter, setFilter, child, open, status, vaccineRow } = model;
  return (
    <>
      <Heading
        icon="syringe"
        title="Caderneta de vacinação"
        text={`Doses de ${short(child.name)}, organizadas por idade.`}
        action={
          <button className={btn} onClick={() => open("record")}>
            <Icon name="plus" /> Registrar vacina
          </button>
        }
      />
      <div className="mb-5 rounded-[20px] bg-[#fff0cb] p-4 text-sm text-[#5d4227]">
        As datas são referências calculadas pela idade, não recomendações individuais. Confirme
        esquemas especiais e atrasos na UBS.{" "}
        <a
          className="font-bold text-[#533815] underline"
          href={official}
          target="_blank"
          rel="noreferrer"
        >
          Calendário oficial do PNI 2026
        </a>
        .
      </div>
      <div className="mb-5 flex flex-wrap gap-2" aria-label="Filtrar por situação">
        {["Todas", "Aplicada", "Próxima", "Pendente", "Atrasada", "Consultar"].map((s) => (
          <button
            key={s}
            aria-pressed={filter === s}
            onClick={() => setFilter(s)}
            className={filter === s ? chipActive : outline}
          >
            {s}
          </button>
        ))}
      </div>
      {doses.some((d) => filter === "Todas" || status(d) === filter) ? (
        <div className="space-y-5">
          {[...new Set(doses.map((d) => d.age))].map((m) => {
            const group = doses.filter(
              (d) => d.age === m && (filter === "Todas" || status(d) === filter),
            );
            return (
              !!group.length && (
                <section key={m}>
                  <h2 className="mb-2 font-display text-xl font-black">{ageTitle(m)}</h2>
                  <div className="grid gap-2">{group.map((d) => vaccineRow(d))}</div>
                </section>
              )
            );
          })}
        </div>
      ) : (
        <Empty>Não há vacinas nessa situação.</Empty>
      )}
    </>
  );
}
