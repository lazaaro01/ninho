import type { Status } from "../domain/types";
import { statusColor } from "./theme";

export default function Tag({ status }: { status: Status }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${statusColor[status]}`}>
      {status}
    </span>
  );
}
