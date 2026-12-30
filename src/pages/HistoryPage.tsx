import type { NinhoViewModel } from "../application/viewModel";
import { Icon } from "../art";
import Empty from "../components/Empty";
import Heading from "../components/Heading";
import { btn, field } from "../components/theme";
import { diff, short } from "../domain/dates";

export default function HistoryPage({ model }: { model: NinhoViewModel }) {
  const { period, setPeriod, kind, setKind, child, go, applied, history, vaccineRow } = model;
  return (
    <>
      <Heading
        icon="clock"
        title="Histórico de vacinação"
        text={`Linha do tempo das vacinas aplicadas em ${short(child.name)}.`}
        action={
          <button onClick={() => go("export")} className={btn}>
            <Icon name="file" /> Exportar
          </button>
        }
      />
      <div className="mb-5 grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-bold">
          Período
          <select className={field} value={period} onChange={(e) => setPeriod(e.target.value)}>
            <option value="">Todo o histórico</option>
            <option value="30">Últimos 30 dias</option>
            <option value="90">Últimos 90 dias</option>
            <option value="365">Últimos 12 meses</option>
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-bold">
          Vacina
          <select value={kind} onChange={(e) => setKind(e.target.value)} className={field}>
            <option value="">Todos os tipos</option>
            {[...new Set(applied.map((d) => d.name))].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
      </div>
      {(() => {
        const list = history.filter(
          (d) =>
            (!kind || kind === d.name) &&
            (!period || diff(child.entries[d.id].date) >= -Number(period)),
        );
        return list.length ? (
          <ol className="ml-2 space-y-2 border-l-2 border-mint pl-3 sm:pl-5">
            {list.map((d) => (
              <li
                key={d.id}
                className="relative before:absolute before:top-6 before:-left-[18px] before:h-2 before:w-2 before:rounded-full before:bg-brand sm:before:-left-[26px]"
              >
                {vaccineRow(d, true)}
              </li>
            ))}
          </ol>
        ) : (
          <Empty>Nenhuma aplicação encontrada para esses filtros.</Empty>
        );
      })()}
    </>
  );
}
