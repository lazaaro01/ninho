import type { Page, Status } from "../domain/types";
export const toastStyle =
  "fixed bottom-24 lg:bottom-7 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100%-2rem)] rounded-full bg-cocoa px-5 py-3 text-sm font-bold text-white shadow-lg print:hidden";
export const panel = "rounded-[25px] border border-line bg-cream shadow-card";
export const buttonBase =
  "inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-center text-sm font-bold transition-[background-color,box-shadow,transform] active:scale-[.98]";
export const btn = `${buttonBase} bg-cocoa text-white shadow-card hover:bg-[#48372c]`;
export const outline = `${buttonBase} border border-line bg-cream text-ink hover:border-[#8ecbc2] hover:bg-mint`;
export const chipActive = `${buttonBase} border border-[#9ed8ce] bg-aqua text-[#153934] hover:bg-[#a6e5d9]`;
export const link =
  "inline-flex min-h-11 items-center gap-1 rounded-lg text-sm font-bold text-deep hover:underline";
export const field =
  "min-h-11 min-w-0 w-full rounded-2xl border border-[#d7c6b4] bg-white px-3.5 py-2 text-ink file:mr-2 file:rounded-full file:border-0 file:bg-mint file:px-3 file:py-1 file:text-ink";
export const statusColor: Record<Status, string> = {
  Aplicada: "bg-mint text-[#216656]",
  Próxima: "bg-[#d9f4f5] text-[#225f75]",
  Pendente: "bg-butter text-[#673f12]",
  Atrasada: "bg-salmon text-[#812d23]",
  Consultar: "bg-[#f1eafb] text-[#614777]",
};
export const colors = {
  mint: "bg-aqua text-[#13584f]",
  coral: "bg-salmon text-[#812d23]",
  gold: "bg-butter text-[#673f12]",
  purple: "bg-[#efe5fa] text-[#5d4177]",
  blue: "bg-[#d9f4f5] text-[#225f75]",
};
export const nav: { page: Page; icon: string; name: string }[] = [
  { page: "home", icon: "home", name: "Início" },
  { page: "vaccines", icon: "syringe", name: "Vacinas" },
  { page: "upcoming", icon: "calendar", name: "Próximas doses" },
  { page: "history", icon: "clock", name: "Histórico" },
  { page: "growth", icon: "chart", name: "Crescimento" },
  { page: "sleep", icon: "moon", name: "Sono" },
  { page: "visits", icon: "brief", name: "Consultas" },
  { page: "album", icon: "album", name: "Álbum" },
  { page: "more", icon: "settings", name: "Configurações" },
];
export const milestones = [
  { icon: "tooth", title: "Primeiro dentinho", color: colors.coral },
  { icon: "steps", title: "Primeiros passinhos", color: colors.gold },
  { icon: "cake", title: "Primeiro aniversário", color: colors.purple },
];
export const artwork: Record<string, string> = {
  syringe: "vial",
  chart: "ruler",
  ruler: "ruler",
  scale: "ruler",
  moon: "moon",
  brief: "stethoscope",
  album: "tooth",
  tooth: "tooth",
  steps: "baby",
  cake: "cake",
  user: "baby",
  settings: "guardian",
  calendar: "syringe",
};
export const themes: Record<string, string> = {
  syringe: "bg-aqua",
  calendar: "bg-salmon",
  clock: "bg-aqua",
  chart: "bg-butter",
  moon: "bg-[#fff0bc]",
  brief: "bg-aqua",
  album: "bg-salmon",
  user: "bg-aqua",
  settings: "bg-[#ffe5d6]",
  file: "bg-aqua",
};
