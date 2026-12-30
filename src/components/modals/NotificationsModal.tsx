import type { NinhoViewModel } from "../../application/viewModel";
import { Icon } from "../../art";
import Empty from "../../components/Empty";
import { btn, outline } from "../../components/theme";
import { fmt, shift, short, today } from "../../domain/dates";
import { doses } from "../../pni";

export default function NotificationsModal({ model }: { model: NinhoViewModel }) {
  const {
    notifications,
    modal,
    setFilter,
    child,
    go,
    flash,
    edit,
    open,
    overdue,
    liveReminders,
    visitAlerts,
    alertCount,
  } = model;
  if (!modal) return null;
  return (
    <>
      {modal.type === "notifications" && (
        <div className="grid gap-3">
          <p className="text-sm text-muted">Avisos simulados no app, sem envio ao dispositivo.</p>
          {!notifications ? (
            <Empty>As notificações estão desativadas nas configurações.</Empty>
          ) : !alertCount ? (
            <Empty>Nenhum aviso novo para {short(child.name)}.</Empty>
          ) : (
            <>
              {!!overdue.length && (
                <button
                  className={`${outline} justify-start`}
                  onClick={() => {
                    setFilter("Atrasada");
                    go("vaccines");
                  }}
                >
                  <Icon name="alert" /> {overdue.length}{" "}
                  {overdue.length === 1 ? "dose para conferir" : "doses para conferir"}
                </button>
              )}
              {liveReminders.map((r) => (
                <div className="grid gap-2 rounded-xl border border-line bg-white p-3" key={r.id}>
                  <b>
                    {doses.find((d) => d.id === r.dose)?.name} · {fmt(r.date)}
                  </b>
                  <div className="flex flex-wrap gap-2">
                    <button
                      className={outline}
                      onClick={() => {
                        edit((c) => ({
                          ...c,
                          reminders: c.reminders.map((x) =>
                            x.id === r.id ? { ...x, done: true } : x,
                          ),
                        }));
                        flash("Lembrete concluído.");
                      }}
                    >
                      Concluir
                    </button>
                    <button
                      className={outline}
                      onClick={() => {
                        edit((c) => ({
                          ...c,
                          reminders: c.reminders.map((x) =>
                            x.id === r.id ? { ...x, snooze: shift(today(), 1) } : x,
                          ),
                        }));
                        flash("Lembrete adiado até amanhã.");
                      }}
                    >
                      Adiar 1 dia
                    </button>
                  </div>
                </div>
              ))}
              {visitAlerts.map((v) => (
                <button key={v.id} className={outline} onClick={() => open("visit", v.id)}>
                  {v.title} · {fmt(v.date)} às {v.time}
                </button>
              ))}
            </>
          )}
          <button className={btn} onClick={() => go("upcoming")}>
            Ver próximas doses e lembretes
          </button>
        </div>
      )}
    </>
  );
}
