import { doses } from "../pni";
import { months, shift, today } from "./dates";
import type { Child } from "./types";

export const uid = () => globalThis.crypto.randomUUID();
export const blank = (): Child => ({
  id: uid(),
  name: "",
  birth: today(),
  sex: "",
  notes: "",
  entries: {},
  readings: [],
  visits: [],
  reminders: [],
  memories: [],
  sleep: [],
});
export function demo(): Child {
  const birth = months(shift(today(), 5), -6);
  return {
    ...blank(),
    id: "lia",
    name: "Helena Martins",
    birth,
    sex: "Feminino",
    notes: "Informações de demonstração.",
    entries: Object.fromEntries(
      doses
        .filter((d) => d.age <= 4)
        .map((d) => [
          d.id,
          {
            date: months(birth, d.age),
            place: "UBS Jardim das Flores",
            professional: "",
            notes: "",
          },
        ]),
    ),
    readings: [
      { id: "r1", date: birth, weight: 3.3, height: 49 },
      { id: "r2", date: months(birth, 2), weight: 5.1, height: 56 },
      { id: "r3", date: months(birth, 4), weight: 6.8, height: 62 },
      { id: "r4", date: shift(today(), -3), weight: 7.4, height: 66 },
    ],
    visits: [
      {
        id: "v1",
        date: shift(today(), 14),
        time: "10:30",
        title: "Pediatria",
        professional: "Dra. Marina Costa",
        place: "Clínica Jardim",
        notes: "Levar a caderneta de papel.",
        reminder: "1",
      },
    ],
    reminders: [{ id: "n1", dose: "6-penta-rotina", offset: 7, date: months(birth, 6) }],
    memories: [
      {
        id: "m1",
        icon: "tooth",
        title: "Primeiro dentinho",
        date: shift(today(), -4),
        notes: "Um sorriso com uma novidade!",
      },
    ],
    sleep: [{ id: "s1", date: shift(today(), -1), hours: 11, notes: "Sono noturno" }],
  };
}
