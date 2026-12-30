import Link from "next/link";
import { Logo } from "@/components/logo";
import { navigation } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <Logo />
        <nav aria-label="Rodapé" className="flex flex-wrap gap-x-8 text-sm">
          {[
            ...navigation,
            { label: "Contato", href: "/contato" },
            { label: "Privacidade", href: "/politica-de-privacidade" },
          ].map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="py-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
