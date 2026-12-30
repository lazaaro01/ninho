import type { NinhoViewModel } from "../application/viewModel";
import { Icon } from "../art";
import Chart from "../components/Chart";
import Empty from "../components/Empty";
import Heading from "../components/Heading";
import { btn, chipActive, colors, outline, panel } from "../components/theme";
import Tile from "../components/Tile";
import { fmt, num, short } from "../domain/dates";

export default function GrowthPage({ model }: { model: NinhoViewModel }) {
  const { metric, setMetric, child, open, readings } = model;
  return (
    <>
      <Heading
        icon="chart"
        title="Crescimento"
        text={`Acompanhe as mudanças de ${short(child.name)} ao longo do tempo.`}
        action={
          <button className={btn} onClick={() => open("reading")}>
            <Icon name="plus" /> Nova medição
          </button>
        }
      />
      <div className="grid items-start gap-5 xl:grid-cols-2">
        <section className={`${panel} p-4 sm:p-6`}>
          <h2 className="mb-2 font-display text-xl font-black">Gráfico de evolução</h2>
          <div className="mb-4 flex gap-2">
            {(["weight", "height"] as const).map((m) => (
              <button
                key={m}
                aria-pressed={m === metric}
                onClick={() => setMetric(m)}
                className={m === metric ? chipActive : outline}
              >
                {m === "weight" ? "Peso (kg)" : "Altura (cm)"}
              </button>
            ))}
          </div>
          <Chart data={readings} metric={metric} />
          <p className="text-sm text-muted">
            Gráfico informativo, sem interpretação clínica ou diagnóstico.
          </p>
        </section>
        <section className={`${panel} p-4 sm:p-6`}>
          <h2 className="mb-3 font-display text-xl font-black">
            Linha do tempo de desenvolvimento
          </h2>
          {readings.length || child.memories.length ? (
            <div className="grid gap-2">
              {[
                ...readings.map((r) => ({
                  id: r.id,
                  date: r.date,
                  text: `${num(r.weight)} kg · ${num(r.height)} cm`,
                  icon: "scale",
                })),
                ...child.memories.map((m) => ({
                  id: m.id,
                  date: m.date,
                  text: m.title,
                  icon: m.icon,
                })),
              ]
                .sort((a, b) => b.date.localeCompare(a.date))
                .map((x) => (
                  <div
                    className="flex items-center gap-3 rounded-xl border border-line p-2.5"
                    key={x.id}
                  >
                    <Tile icon={x.icon} color={colors.mint} />
                    <div>
                      <b>{x.text}</b>
                      <p className="text-sm text-muted">{fmt(x.date)}</p>
                    </div>
                  </div>
                ))}
            </div>
          ) : (
            <Empty>Ainda não há medições ou conquistas.</Empty>
          )}
        </section>
      </div>
    </>
  );
}
