import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { Logo } from "@/components/logo";
import { navigation } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b bg-background/90 backdrop-blur">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-8 py-3">
        <Link href="/" aria-label="Fluxo SEO, página inicial" className="md:mr-auto">
          <Logo />
        </Link>
        <nav
          aria-label="Principal"
          className="order-last flex w-full gap-6 pt-1 text-sm md:order-none md:w-auto md:gap-8 md:pt-0"
        >
          {navigation.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="py-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              {label}
            </Link>
          ))}
        </nav>
        <ButtonLink href="/contato" className="h-10 px-4 text-sm">
          Fale conosco
        </ButtonLink>
      </div>
    </header>
  );
}
