import type { NinhoViewModel } from "../application/viewModel";
import { Icon } from "../art";
import Empty from "../components/Empty";
import Heading from "../components/Heading";
import { btn, colors, panel } from "../components/theme";
import Tile from "../components/Tile";
import { fmt, num } from "../domain/dates";

export default function SleepPage({ model }: { model: NinhoViewModel }) {
  const { child, open } = model;
  return (
    <>
      <Heading
        icon="moon"
        title="Sono"
        text="Guarde anotações sobre as noites e os cochilos."
        action={
          <button className={btn} onClick={() => open("sleep")}>
            <Icon name="plus" /> Registrar sono
          </button>
        }
      />
      {child.sleep.length ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {[...child.sleep]
            .sort((a, b) => b.date.localeCompare(a.date))
            .map((s) => (
              <div className={`${panel} flex items-center gap-3 p-4`} key={s.id}>
                <Tile icon="moon" color={colors.gold} size="h-14 w-14" />
                <div>
                  <b className="font-display text-xl font-black">{num(s.hours)} horas</b>
                  <p className="text-sm text-muted">
                    {fmt(s.date)}
                    {s.notes && ` · ${s.notes}`}
                  </p>
                </div>
              </div>
            ))}
        </div>
      ) : (
        <Empty>Nenhum registro de sono ainda.</Empty>
      )}
    </>
  );
}
