import { Icon } from "../../art";
import Clay from "../Clay";

const features = [
  {
    art: "vial",
    icon: "syringe",
    title: "Uma dose de tranquilidade",
    text: "Vacinas, próximas doses e histórico juntos. Para conferir sem procurar em mil lugares.",
    label: "Vacinação",
    color: "bg-[#d8f3ec]",
  },
  {
    art: "ruler",
    icon: "chart",
    title: "Crescer é uma aventura",
    text: "Registre peso e altura e acompanhe, com gráficos, cada pedacinho dessa evolução.",
    label: "Crescimento",
    color: "bg-[#ffedbd]",
  },
  {
    art: "stethoscope",
    icon: "brief",
    title: "Cuidado que cabe na rotina",
    text: "Organize consultas e anote como foram as noites e os cochilos do seu pequeno.",
    label: "Consultas e sono",
    color: "bg-[#ffe1d7]",
  },
  {
    art: "cake",
    icon: "album",
    title: "Pequenas grandes primeiras vezes",
    text: "O primeiro dente, os passinhos, o aniversário. Guarde as conquistas que viram história.",
    label: "Álbum de conquistas",
    color: "bg-[#eee5f5]",
  },
];

export default function FeatureCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
      {features.map((feature) => (
        <article
          key={feature.art}
          className={`relative flex flex-col items-start rounded-[28px] p-6 pb-7 ${feature.color}`}
        >
          <Clay
            art={feature.art}
            fallback={<Icon name={feature.icon} width="52" height="52" />}
            className="mb-5 h-[91px] w-[91px] transition-transform duration-300 motion-safe:hover:-rotate-6"
          />
          <p className="mb-2 text-[11px] font-bold tracking-[.11em] text-[#62544c] uppercase">
            {feature.label}
          </p>
          <h3 className="max-w-52 font-display text-[23px] leading-[1.12] font-black tracking-[-.025em]">
            {feature.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#584e45]">{feature.text}</p>
        </article>
      ))}
    </div>
  );
}
