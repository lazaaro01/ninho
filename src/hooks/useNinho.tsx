import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon } from "../art";
import Tag from "../components/Tag";
import { btn, panel, statusColor } from "../components/theme";
import Tile from "../components/Tile";
import { ageTitle, diff, fmt, shift, today } from "../domain/dates";
import type { Child, Modal, Page } from "../domain/types";
import { doseStatus, dueDate } from "../domain/vaccination";
import { doses, type Dose } from "../pni";
import { usePersistentFamily } from "./usePersistentFamily";

export default function useNinho() {
  const {
    children,
    setChildren,
    active,
    setActive,
    name,
    setName,
    notifications,
    setNotifications,
    storageError,
  } = usePersistentFamily();
  const [page, setPage] = useState<Page>("home");
  const [modal, setModal] = useState<Modal | null>(null);
  const [toast, setToast] = useState("");
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState("");
  const [filter, setFilter] = useState("Todas");
  const [period, setPeriod] = useState("");
  const [kind, setKind] = useState("");
  const [metric, setMetric] = useState<"weight" | "height">("weight");
  const [visMode, setVisMode] = useState("Lista");
  const [recordDose, setRecordDose] = useState("");
  const main = useRef<HTMLElement>(null);
  const child = children.find((c) => c.id === active) || children[0];
  const go = (p: Page) => {
    setPage(p);
    setModal(null);
    window.scrollTo({ top: 0 });
    requestAnimationFrame(() => main.current?.focus({ preventScroll: true }));
  };
  const flash = (message: string) => setToast(message);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3400);
    return () => clearTimeout(t);
  }, [toast]);
  const edit = (fn: (c: Child) => Child) =>
    setChildren((list) => list.map((c) => (c.id === child.id ? fn(c) : c)));
  const open = (type: Modal["type"], id?: string) => {
    setFormError("");
    setBusy(false);
    if (type === "record") setRecordDose(id || "");
    setModal({ type, id });
  };
  const close = () => {
    if (!busy) setModal(null);
  };
  const saved = (message: string) => {
    setModal(null);
    flash(message);
  };
  const due = (dose: Dose) => dueDate(child, dose);
  const status = (dose: Dose) => doseStatus(child, dose);
  const overdue = doses.filter((d) => status(d) === "Atrasada");
  const pending = doses.filter((d) => status(d) === "Próxima");
  const future = doses.filter((d) => status(d) === "Pendente");
  const applied = doses.filter((d) => child.entries[d.id]);
  const ageDoses = doses.filter((d) => !d.condition && diff(due(d)) <= 0);
  const progress = ageDoses.length
    ? Math.round((ageDoses.filter((d) => child.entries[d.id]).length / ageDoses.length) * 100)
    : 0;
  const next = pending[0] || future[0];
  const nextReminder = child.reminders.find((r) => r.dose === next?.id && !r.done);
  const readings = [...child.readings].sort((a, b) => a.date.localeCompare(b.date));
  const latest = readings.at(-1);
  const history = [...applied].sort((a, b) =>
    child.entries[b.id].date.localeCompare(child.entries[a.id].date),
  );
  const visits = [...child.visits].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const liveReminders = child.reminders.filter(
    (r) => !r.done && (r.snooze || shift(r.date, -r.offset)) <= today() && !child.entries[r.dose],
  );
  const visitAlerts = visits.filter(
    (v) => v.reminder !== "" && diff(v.date) >= 0 && diff(v.date) <= Number(v.reminder),
  );
  const alertCount = notifications
    ? liveReminders.length + visitAlerts.length + Number(overdue.length > 0)
    : 0;
  const chosenDose = doses.find((d) => d.id === modal?.id);
  const currentRecord = child.entries[recordDose];
  const currentReminder = child.reminders.find((r) => r.id === modal?.id);
  const currentVisit = visits.find((v) => v.id === modal?.id);
  const formChild = children.find((c) => c.id === modal?.id);
  const selectChild = (id: string) => {
    setActive(id);
    setFilter("Todas");
    setKind("");
    setPeriod("");
    flash("Perfil selecionado.");
  };
  const dateLabel = (d: Dose) =>
    d.condition ? d.condition : `${ageTitle(d.age)} · ${fmt(due(d))}`;
  const vaccineRow = (d: Dose, hist = false) => (
    <button
      key={d.id}
      onClick={() => open("details", d.id)}
      className={`${panel} flex w-full items-center gap-2.5 p-3 text-left transition-colors hover:bg-mint/40 sm:gap-3 sm:p-4`}
    >
      <Tile icon={hist ? "check" : "syringe"} color={statusColor[status(d)]} />
      <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
        <b className="block font-display text-[17px] font-black">{d.name}</b>
        <span className="block text-sm text-muted">
          {d.dose} · {hist ? fmt(child.entries[d.id].date) : dateLabel(d)}
        </span>
        {hist && (
          <span className="block text-sm text-muted">
            {[child.entries[d.id].place, child.entries[d.id].notes].filter(Boolean).join(" · ")}
          </span>
        )}
      </span>
      <Tag status={status(d)} />
      <Icon name="right" className="hidden shrink-0 text-muted sm:block" width="16" />
    </button>
  );

  const submit =
    (fn: (data: FormData) => void | Promise<void>) => async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setFormError("");
      try {
        await fn(new FormData(e.currentTarget));
      } catch (err) {
        setFormError(err instanceof Error ? err.message : "Não foi possível salvar.");
        setBusy(false);
      }
    };
  const str = (d: FormData, key: string) => String(d.get(key) ?? "").trim();
  async function image(data: FormData, key: string) {
    const f = data.get(key);
    if (!(f instanceof File) || !f.size) return undefined;
    if (
      !["image/png", "image/jpeg", "image/webp", "image/gif"].includes(f.type) ||
      f.size > 4_000_000
    )
      throw Error("Escolha uma imagem PNG, JPG, WEBP ou GIF de até 4 MB.");
    setBusy(true);
    try {
      return await new Promise<string>((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(String(r.result));
        r.onerror = () => reject(Error("Não foi possível abrir a imagem."));
        r.readAsDataURL(f);
      });
    } finally {
      setBusy(false);
    }
  }
  const saveButton = (label: string) => (
    <>
      {formError && (
        <p role="alert" className="rounded-xl bg-[#fbe5df] p-3 text-sm font-bold text-[#963f35]">
          {formError}
        </p>
      )}
      <button disabled={busy} className={`${btn} w-full disabled:opacity-70`}>
        {busy ? "Carregando imagem…" : label}
      </button>
    </>
  );
  const share = async () => {
    const text = [
      "NINHO · Relatório de vacinação",
      `${child.name} · Nascimento: ${fmt(child.birth)}`,
      "Relatório dos registros digitais; não substitui a documentação oficial.",
      ...history.map((d) => {
        const e = child.entries[d.id];
        return [d.name, d.dose, fmt(e.date), e.place, e.professional, e.notes]
          .filter(Boolean)
          .join(" · ");
      }),
    ].join("\n");
    try {
      if (navigator.share) await navigator.share({ title: "Relatório NINHO", text });
      else {
        await navigator.clipboard.writeText(text);
        flash("Histórico copiado para compartilhar.");
      }
    } catch (e) {
      if (!(e instanceof Error && e.name === "AbortError"))
        flash("Não foi possível compartilhar. Tente gerar o PDF.");
    }
  };

  return {
    children,
    setChildren,
    active,
    setActive,
    name,
    setName,
    notifications,
    setNotifications,
    storageError,
    page,
    modal,
    toast,
    busy,
    formError,
    filter,
    setFilter,
    period,
    setPeriod,
    kind,
    setKind,
    metric,
    setMetric,
    visMode,
    setVisMode,
    recordDose,
    setRecordDose,
    main,
    child,
    go,
    flash,
    edit,
    open,
    close,
    saved,
    due,
    status,
    overdue,
    pending,
    future,
    applied,
    ageDoses,
    progress,
    next,
    nextReminder,
    readings,
    latest,
    history,
    visits,
    liveReminders,
    visitAlerts,
    alertCount,
    chosenDose,
    currentRecord,
    currentReminder,
    currentVisit,
    formChild,
    selectChild,
    dateLabel,
    vaccineRow,
    submit,
    str,
    image,
    saveButton,
    share,
  };
}
