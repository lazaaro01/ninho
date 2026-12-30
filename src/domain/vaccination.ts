import type { Dose } from "../pni";
import { diff, months } from "./dates";
import type { Child, Status } from "./types";

export const dueDate = (child: Child, dose: Dose) => months(child.birth, dose.age);

export function doseStatus(child: Child, dose: Dose): Status {
  if (child.entries[dose.id]) return "Aplicada";
  if (dose.condition) return "Consultar";
  const remaining = diff(dueDate(child, dose));
  if (remaining < 0) return "Atrasada";
  return remaining <= 30 ? "Próxima" : "Pendente";
}
