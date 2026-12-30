import Logo from "../Logo";

export default function Brand() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Logo />
      <span className="text-left">
        <span className="block font-display text-[27px] leading-none font-black tracking-[.025em]">
          NINHO
        </span>
        <span className="mt-1 hidden text-[11px] font-semibold tracking-[.025em] text-muted min-[480px]:block">
          Pequenos cuidados. Grandes histórias.
        </span>
      </span>
    </span>
  );
}
