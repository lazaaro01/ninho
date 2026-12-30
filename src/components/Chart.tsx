import { fmt, num } from "../domain/dates";
import type { Reading } from "../domain/types";
import Empty from "./Empty";

export default function Chart({ data, metric }: { data: Reading[]; metric: "weight" | "height" }) {
  if (!data.length) return <Empty>Registre uma medição para começar o gráfico.</Empty>;
  const vals = data.map((r) => r[metric]),
    min = Math.min(...vals),
    max = Math.max(...vals),
    unit = metric === "weight" ? "kg" : "cm";
  const first = Date.parse(data[0].date),
    last = Date.parse(data.at(-1)!.date);
  const points = data.map((r, i) => ({
    x: first === last ? 180 : 37 + (303 * (Date.parse(r.date) - first)) / (last - first),
    y: max === min ? 62 : 103 - (83 * (vals[i] - min)) / (max - min),
  }));
  return (
    <svg
      viewBox="0 0 360 148"
      className="w-full"
      role="img"
      aria-label={`${metric === "weight" ? "Peso" : "Altura"}: ${data.map((r, i) => `${num(vals[i])} ${unit} em ${fmt(r.date)}`).join(", ")}`}
    >
      <path d="M36 20h305M36 62h305M36 104h305" stroke="#dbe9e3" strokeDasharray="4 3" />
      {max !== min && (
        <>
          <text x="0" y="24" fontSize="12" fill="#526763">
            {num(max)}
          </text>
          <text x="0" y="108" fontSize="12" fill="#526763">
            {num(min)}
          </text>
        </>
      )}
      <polyline
        points={points.map((p) => `${p.x},${p.y}`).join(" ")}
        fill="none"
        stroke="#087b70"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="4.5" fill="white" stroke="#087b70" strokeWidth="2">
          <title>{`${num(vals[i])} ${unit} • ${fmt(data[i].date)}`}</title>
        </circle>
      ))}
      <text
        x={points[0].x}
        y="134"
        textAnchor={first === last ? "middle" : "start"}
        fontSize="12"
        fill="#526763"
      >
        {fmt(data[0].date, { day: "numeric", month: "short" })}
      </text>
      {first !== last && (
        <text x="340" y="134" textAnchor="end" fontSize="12" fill="#526763">
          {fmt(data.at(-1)!.date, { day: "numeric", month: "short" })}
        </text>
      )}
    </svg>
  );
}
