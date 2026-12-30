import { type ReactNode } from "react";
import { colors } from "./theme";
import Tile from "./Tile";

export default function Empty({ children }: { children: ReactNode }) {
  return (
    <div className="grid justify-items-center gap-2 rounded-[22px] border border-dashed border-[#d7c6b4] bg-cream p-5 text-center text-sm text-muted">
      <Tile icon="heart" color={colors.coral} size="h-9 w-9" />
      {children}
    </div>
  );
}
