import Link from "next/link";
import { services } from "@/content/services";

export function Services() {
  return (
    <section id="servicos" className="border-t py-20 lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_2fr]">
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          O que fazemos pelo seu site
        </h2>
        <ul className="divide-y border-y">
          {services.map(({ slug, title, description }) => (
            <li key={slug} className="grid gap-2 py-7 sm:grid-cols-[12rem_1fr] sm:gap-8">
              <h3 className="text-xl font-semibold">
                <Link
                  href={`/servicos/${slug}`}
                  className="underline decoration-primary underline-offset-6 transition-colors hover:text-primary"
                >
                  {title}
                </Link>
              </h3>
              <p className="leading-relaxed text-pretty text-muted-foreground">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
