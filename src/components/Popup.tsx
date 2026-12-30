import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "../art";

export default function Popup({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => {
      d?.close();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="m-auto max-h-[90dvh] w-[calc(100%-24px)] max-w-lg overflow-auto rounded-[26px] border border-line bg-paper text-ink shadow-xl"
    >
      <div className="p-4 sm:p-6">
        <header className="mb-5 flex items-center justify-between gap-3 rounded-[20px] bg-aqua px-4 py-3">
          <h2 id="modal-title" className="font-display text-[25px] leading-tight font-black">
            {title}
          </h2>
          <button
            onClick={close}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-cream hover:bg-white"
            aria-label="Fechar"
          >
            <Icon name="close" />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
