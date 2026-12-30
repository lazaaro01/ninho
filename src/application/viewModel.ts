import type { ReactNode } from "react";
import type useNinho from "../hooks/useNinho";

export type NinhoViewModel = ReturnType<typeof useNinho> & { switcher: ReactNode };
