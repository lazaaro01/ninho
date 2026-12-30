import { demo } from "../domain/children";
import type { Child } from "../domain/types";

export const STORAGE_KEY = "ninho.family.v1";
export type FamilyState = {
  children: Child[];
  active: string;
  name: string;
  notifications: boolean;
};
type StoragePort = Pick<Storage, "getItem" | "setItem">;
type RecordValue = Record<string, unknown>;
const object = (value: unknown): value is RecordValue =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const text = (value: unknown): value is string => typeof value === "string";
const date = (value: unknown) =>
  text(value) && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
const finite = (value: unknown) => typeof value === "number" && Number.isFinite(value);
const optionalText = (value: unknown) => value === undefined || text(value);
const strings = (value: RecordValue, keys: string[]) => keys.every((key) => text(value[key]));
const list = (value: unknown, valid: (item: RecordValue) => boolean) =>
  Array.isArray(value) && value.every((item) => object(item) && valid(item));

function validChild(value: unknown): value is Child {
  if (
    !object(value) ||
    !strings(value, ["id", "name", "sex", "notes"]) ||
    !value.id ||
    !date(value.birth) ||
    !optionalText(value.photo) ||
    !object(value.entries)
  )
    return false;
  return (
    Object.values(value.entries).every(
      (entry) =>
        object(entry) &&
        date(entry.date) &&
        strings(entry, ["place", "professional", "notes"]) &&
        optionalText(entry.proof),
    ) &&
    list(
      value.readings,
      (item) =>
        strings(item, ["id"]) && date(item.date) && finite(item.weight) && finite(item.height),
    ) &&
    list(
      value.visits,
      (item) =>
        strings(item, ["id", "time", "title", "professional", "place", "notes", "reminder"]) &&
        date(item.date),
    ) &&
    list(
      value.reminders,
      (item) =>
        strings(item, ["id", "dose"]) &&
        date(item.date) &&
        finite(item.offset) &&
        (item.done === undefined || typeof item.done === "boolean") &&
        (item.snooze === undefined || date(item.snooze)),
    ) &&
    list(
      value.memories,
      (item) => strings(item, ["id", "title", "icon", "notes"]) && date(item.date),
    ) &&
    list(
      value.sleep,
      (item) => strings(item, ["id", "notes"]) && date(item.date) && finite(item.hours),
    )
  );
}

export function createInitialFamily(): FamilyState {
  const child = demo();
  return { children: [child], active: child.id, name: "Camila", notifications: true };
}

export function loadFamily(storage: StoragePort): {
  state: FamilyState;
  error: string;
  writable: boolean;
} {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (raw === null) return { state: createInitialFamily(), error: "", writable: true };
    const value: unknown = JSON.parse(raw);
    if (
      !object(value) ||
      value.version !== 1 ||
      !Array.isArray(value.children) ||
      !value.children.length ||
      !value.children.every(validChild) ||
      new Set(value.children.map((child) => child.id)).size !== value.children.length ||
      !text(value.active) ||
      !text(value.name) ||
      typeof value.notifications !== "boolean"
    ) {
      throw new Error("Invalid stored family");
    }
    const children = value.children as Child[];
    return {
      state: {
        children,
        active: children.some((child) => child.id === value.active) ? value.active : children[0].id,
        name: value.name,
        notifications: value.notifications,
      },
      error: "",
      writable: true,
    };
  } catch {
    return {
      state: createInitialFamily(),
      error:
        "Não foi possível ler os dados locais. Os dados anteriores foram preservados. As alterações desta sessão não serão salvas até resolver o acesso ou os dados inválidos no navegador.",
      writable: false,
    };
  }
}

export function saveFamily(storage: StoragePort, state: FamilyState): string {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, ...state }));
    return "";
  } catch {
    return "Não foi possível salvar no navegador. O armazenamento pode estar cheio ou bloqueado. As alterações atuais estão apenas nesta sessão; exporte a caderneta antes de sair.";
  }
}
