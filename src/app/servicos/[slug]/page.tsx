import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import { JsonLd } from "@/components/json-ld";
import { services } from "@/content/services";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function getService(params: PageProps<"/servicos/[slug]">["params"]) {
  const { slug } = await params;
  return services.find((service) => service.slug === slug) ?? notFound();
}

export async function generateMetadata({
  params,
}: PageProps<"/servicos/[slug]">): Promise<Metadata> {
  const service = await getService(params);
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/servicos/${service.slug}` },
  };
}

const headingClass = "text-3xl font-semibold tracking-tight text-balance";

export default async function ServicePage({ params }: PageProps<"/servicos/[slug]">) {
  const service = await getService(params);
  const url = `${site.url}/servicos/${service.slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@type": "Service",
          name: service.title,
          description: service.metaDescription,
          url,
          provider: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: site.url },
            { "@type": "ListItem", position: 2, name: service.title, item: url },
          ],
        }}
      />

      <section className="container-page py-16 lg:py-24">
        <nav aria-label="Trilha de navegação" className="text-sm text-muted-foreground">
          <ol className="flex gap-2">
            <li>
              <Link href="/" className="transition-colors hover:text-foreground">
                Início
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{service.title}</li>
          </ol>
        </nav>
        <h1 className="mt-8 max-w-4xl text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl">
          {service.headline}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
          {service.intro}
        </p>
        <ButtonLink href="/contato" className="mt-10">
          Pedir um diagnóstico
        </ButtonLink>
      </section>

      <section className="border-t bg-card py-16 lg:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_2fr]">
          <h2 className={headingClass}>Quando faz sentido</h2>
          <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {service.signs.map((sign) => (
              <li key={sign} className="border-l-2 border-primary pl-5 leading-relaxed text-pretty">
                {sign}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t py-16 lg:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_2fr]">
          <h2 className={headingClass}>O que está incluído</h2>
          <ul className="divide-y border-y">
            {service.includes.map(({ title, description }) => (
              <li key={title} className="grid gap-2 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="leading-relaxed text-pretty text-muted-foreground">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t py-16 lg:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_2fr]">
          <h2 className={headingClass}>Dúvidas comuns</h2>
          <div className="space-y-10">
            {service.questions.map(({ title, description }) => (
              <div key={title}>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-pretty text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t bg-card py-16 lg:py-24">
        <div className="container-page">
          <h2 className={headingClass}>Conheça os outros serviços</h2>
          <ul className="mt-10 grid gap-10 sm:grid-cols-2">
            {services
              .filter(({ slug }) => slug !== service.slug)
              .map(({ slug, title, description }) => (
                <li key={slug}>
                  <h3 className="text-xl font-semibold">
                    <Link
                      href={`/servicos/${slug}`}
                      className="text-primary underline-offset-4 hover:underline"
                    >
                      {title}
                    </Link>
                  </h3>
                  <p className="mt-3 max-w-md leading-relaxed text-pretty text-muted-foreground">
                    {description}
                  </p>
                </li>
              ))}
          </ul>
        </div>
      </section>
    </>
  );
}
