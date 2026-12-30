import { type ReactNode } from "react";
import { themes } from "./theme";
import Tile from "./Tile";

export default function Heading({
  icon,
  title,
  text,
  action,
}: {
  icon: string;
  title: string;
  text: string;
  action?: ReactNode;
}) {
  return (
    <header
      className={`mb-5 flex flex-wrap items-end justify-between gap-x-5 gap-y-4 rounded-[26px] p-4 shadow-card sm:mb-6 sm:p-6 ${themes[icon] || "bg-aqua"}`}
    >
      <div className="flex min-w-0 flex-1 basis-68 items-center gap-3 sm:gap-4">
        <Tile
          icon={icon}
          color="bg-cream text-ink shadow-card"
          size="h-[60px] w-[60px] sm:h-[72px] sm:w-[72px]"
        />
        <div className="min-w-0">
          <h1 className="font-display text-[27px] leading-[1.04] font-black tracking-[-.035em] sm:text-[37px]">
            {title}
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-[#493c34] sm:text-[15px]">{text}</p>
        </div>
      </div>
      {action && <div className="max-w-full shrink-0">{action}</div>}
    </header>
  );
}
