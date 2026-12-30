import { ButtonLink } from "@/components/button-link";
import { LogoSymbol } from "@/components/logo";

// Buscas dispersas à esquerda convergem para um único ponto: o site do cliente.
const paths = [20, 100, 180, 260, 340, 420].map(
  (y) => `M0 ${y} C 170 ${y}, 180 220, 340 220`,
);

function FlowLines() {
  return (
    <svg viewBox="0 0 480 440" fill="none" aria-hidden="true" className="w-full">
      {paths.map((d, index) => (
        <g key={d} strokeWidth="2">
          <path d={d} className="stroke-border" />
          <path
            d={d}
            pathLength={100}
            className="flow-pulse stroke-primary"
            style={{ animationDelay: `${index * -1.9}s` }}
          />
        </g>
      ))}
      <LogoSymbol x="352" y="156" width="128" height="128" />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="container-page grid items-center gap-12 py-20 lg:grid-cols-[1.25fr_1fr] lg:py-32">
      <div>
        <h1 className="text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-6xl">
          Seu cliente já está procurando. Faça ele chegar até você.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
          A Fluxo SEO melhora a posição do seu site no Google e transforma buscas em contatos para
          a sua empresa.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/contato">Pedir um diagnóstico</ButtonLink>
          <ButtonLink href="#servicos" variant="ghost" className="px-3 sm:px-6">
            Ver serviços
          </ButtonLink>
        </div>
      </div>
      <div className="hidden lg:block">
        <FlowLines />
      </div>
    </section>
  );
}
