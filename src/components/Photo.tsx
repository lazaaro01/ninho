import { useState } from "react";
import { Baby } from "../art";
import type { Child } from "../domain/types";
import Clay from "./Clay";

export default function Photo({ child, square = false }: { child: Child; square?: boolean }) {
  const [failed, fail] = useState(false);
  return (
    <span
      className={`relative grid shrink-0 place-items-center overflow-hidden bg-mint ${square ? "h-24 w-24 rounded-3xl" : "h-10 w-10 rounded-full"}`}
    >
      {child.photo && !failed ? (
        <img
          src={child.photo}
          className="h-full w-full object-cover"
          alt=""
          onError={() => fail(true)}
        />
      ) : (
        <Clay art="baby" fallback={<Baby compact />} className="h-[86%] w-[86%]" />
      )}
    </span>
  );
}
