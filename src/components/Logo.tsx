/** The KeenVector lockup. `onLight` is the same logo with "Keen" in ink, as the admin app draws it on light grounds. */
export function Logo({ className = "", onLight = false }: { className?: string; onLight?: boolean }) {
  return (
    <img
      src={onLight ? "/brand/logo-lockup-light.svg" : "/brand/logo-lockup-dark.svg"}
      alt="KeenVector"
      className={`h-8 w-auto ${className}`}
    />
  );
}
