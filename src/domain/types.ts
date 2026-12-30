export type Entry = {
  date: string;
  place: string;
  professional: string;
  notes: string;
  proof?: string;
};
export type Reading = { id: string; date: string; weight: number; height: number };
export type Visit = {
  id: string;
  date: string;
  time: string;
  title: string;
  professional: string;
  place: string;
  notes: string;
  reminder: string;
};
export type Reminder = {
  id: string;
  dose: string;
  date: string;
  offset: number;
  done?: boolean;
  snooze?: string;
};
export type Memory = { id: string; title: string; date: string; icon: string; notes: string };
export type Sleep = { id: string; date: string; hours: number; notes: string };
export type Child = {
  id: string;
  name: string;
  birth: string;
  sex: string;
  notes: string;
  photo?: string;
  entries: Record<string, Entry>;
  readings: Reading[];
  visits: Visit[];
  reminders: Reminder[];
  memories: Memory[];
  sleep: Sleep[];
};
export type Page =
  | "home"
  | "vaccines"
  | "upcoming"
  | "history"
  | "growth"
  | "sleep"
  | "visits"
  | "album"
  | "more"
  | "profile"
  | "export";
export type Modal = {
  type:
    | "actions"
    | "details"
    | "record"
    | "reminder"
    | "child"
    | "reading"
    | "visit"
    | "memory"
    | "sleep"
    | "notifications"
    | "onboarding"
    | "remove"
    | "help";
  id?: string;
};
export type Status = "Aplicada" | "Próxima" | "Pendente" | "Atrasada" | "Consultar";
