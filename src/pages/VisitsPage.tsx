import type { NinhoViewModel } from "../application/viewModel";
import { Icon } from "../art";
import Calendar from "../components/Calendar";
import Empty from "../components/Empty";
import Heading from "../components/Heading";
import { btn, chipActive, colors, link, outline, panel } from "../components/theme";
import Tile from "../components/Tile";
import { ago, fmt, shift, short } from "../domain/dates";

export default function VisitsPage({ model }: { model: NinhoViewModel }) {
  const { visMode, setVisMode, child, open, visits } = model;
  return (
    <>
      <Heading
        icon="brief"
        title="Consultas médicas"
        text={`Organize os compromissos de ${short(child.name)}.`}
        action={
          <button className={btn} onClick={() => open("visit")}>
            <Icon name="plus" /> Nova consulta
          </button>
        }
      />
      <div className="mb-4 flex gap-2">
        {["Lista", "Calendário"].map((v) => (
          <button
            key={v}
            aria-pressed={visMode === v}
            onClick={() => setVisMode(v)}
            className={visMode === v ? chipActive : outline}
          >
            {v}
          </button>
        ))}
      </div>
      {visMode === "Calendário" ? (
        <div className="max-w-lg">
          <Calendar
            events={visits.map((v) => ({
              date: v.date,
              label: `${v.time} · ${v.title} · ${v.professional}`,
            }))}
          />
        </div>
      ) : visits.length ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {visits.map((v) => (
            <div className={`${panel} p-4`} key={v.id}>
              <div className="flex items-start gap-3">
                <Tile icon="brief" color={colors.gold} />
                <div>
                  <h2 className="font-display text-xl font-black">{v.title}</h2>
                  <p className="text-sm font-bold text-deep">
                    {fmt(v.date)} às {v.time} · {ago(v.date)}
                  </p>
                  <p className="mt-2 text-sm text-muted">{v.professional}</p>
                  <p className="text-sm text-muted">{v.place}</p>
                  {v.notes && <p className="mt-2 text-sm text-muted">{v.notes}</p>}
                  {v.reminder !== "" && (
                    <p className="mt-1 text-sm text-muted">
                      Lembrete simulado: {fmt(shift(v.date, -Number(v.reminder)))}
                    </p>
                  )}
                </div>
              </div>
              <button className={`${link} mt-2`} onClick={() => open("visit", v.id)}>
                Editar consulta <Icon name="right" width="16" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <Empty>Nenhuma consulta agendada.</Empty>
      )}
    </>
  );
}
