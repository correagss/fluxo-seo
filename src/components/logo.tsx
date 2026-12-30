import type { SVGProps } from "react";

/** Símbolo da marca: um ƒ verde e uma segunda curva que, juntos, formam um X. */
export function LogoSymbol(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      strokeWidth="10"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 14C32 14 36 24 41 34M59 66C64 76 68 86 88 86" stroke="#fafafa" />
      <path d="M12 86C58 86 42 14 88 14M50 50H80" stroke="#22c55e" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
      <LogoSymbol className="size-7" />
      Fluxo SEO
    </span>
  );
}
