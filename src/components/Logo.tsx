export default function Logo({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}brand/ninho-logo-transparent.png`}
      alt=""
      aria-hidden="true"
      width="44"
      height="44"
      className={`shrink-0 object-contain ${className}`}
    />
  );
}
