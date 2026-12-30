import { useState, type ReactNode } from "react";

export default function Clay({
  art,
  fallback,
  className = "",
}: {
  art: string;
  fallback: ReactNode;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <span className={`grid place-items-center ${className}`} aria-hidden="true">
      {failed ? (
        fallback
      ) : (
        <img
          src={`${import.meta.env.BASE_URL}ninho/${art}.webp`}
          alt=""
          draggable="false"
          onError={() => setFailed(true)}
          className="h-full w-full min-h-0 object-contain"
        />
      )}
    </span>
  );
}
