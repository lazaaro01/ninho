import { useState } from "react";
import { Icon } from "../art";
import { dateOf, fmt, months, shift, today } from "../domain/dates";
import { outline, panel } from "./theme";

export default function Calendar({ events }: { events: { date: string; label: string }[] }) {
  const [current, setCurrent] = useState(today().slice(0, 7) + "-01");
  const [selected, setSelected] = useState(today());
  const start = dateOf(current),
    number = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate();
  const selectedEvents = events.filter((v) => v.date === selected);
  return (
    <section className={`${panel} p-4 sm:p-5`} aria-label="Calendário mensal">
      <div className="mb-3 flex items-center justify-between gap-2">
        <button
          className={`${outline} px-2.5`}
          aria-label="Mês anterior"
          onClick={() => {
            const n = months(current, -1);
            setCurrent(n);
            setSelected(n);
          }}
        >
          <Icon name="left" />
        </button>
        <h2 className="text-center font-display text-lg font-extrabold capitalize">
          {fmt(current, { month: "long", year: "numeric" })}
        </h2>
        <button
          className={`${outline} px-2.5`}
          aria-label="Próximo mês"
          onClick={() => {
            const n = months(current, 1);
            setCurrent(n);
            setSelected(n);
          }}
        >
          <Icon name="right" />
        </button>
      </div>
      <div className="grid grid-cols-7 text-center text-sm">
        {["D", "S", "T", "Q", "Q", "S", "S"].map((n, i) => (
          <span key={i} className="py-2 font-bold text-muted">
            {n}
          </span>
        ))}
        {Array.from({ length: start.getDay() }, (_, i) => (
          <span key={`blank-${i}`} />
        ))}
        {Array.from({ length: number }, (_, i) => {
          const d = shift(current, i),
            has = events.some((v) => v.date === d);
          return (
            <button
              key={d}
              onClick={() => setSelected(d)}
              aria-label={`${fmt(d)}${has ? ", com eventos" : ""}`}
              aria-pressed={d === selected}
              className={`relative min-h-11 rounded-full font-semibold ${selected === d ? "bg-cocoa text-white" : has ? "bg-mint hover:bg-aqua" : "hover:bg-mint"}`}
            >
              {i + 1}
              {has && (
                <span
                  className={`absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full ${selected === d ? "bg-white" : "bg-brand"}`}
                />
              )}
            </button>
          );
        })}
      </div>
      <div className="mt-3 border-t border-line pt-3 text-sm">
        <b>{fmt(selected)}</b>
        {selectedEvents.length ? (
          <ul className="mt-1 space-y-1 text-muted">
            {selectedEvents.map((v, i) => (
              <li key={i}>{v.label}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-1 text-muted">Nenhum evento neste dia.</p>
        )}
      </div>
    </section>
  );
}
