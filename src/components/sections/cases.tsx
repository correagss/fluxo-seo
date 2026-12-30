import { cases } from "@/content/cases";

export function Cases() {
  if (cases.length === 0) return null;

  return (
    <section id="cases" className="border-t py-20 lg:py-28">
      <div className="container-page">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Resultados de clientes</h2>
        <ul className="mt-12 divide-y border-y">
          {cases.map(({ client, summary, metric, before, after, period }) => (
            <li key={client} className="grid gap-6 py-8 sm:grid-cols-2">
              <div>
                <h3 className="text-xl font-semibold">{client}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{summary}</p>
              </div>
              <div>
                <p className="text-3xl font-semibold tabular-nums">
                  <span className="text-muted-foreground">{before}</span> →{" "}
                  <span className="text-primary">{after}</span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {metric}, {period}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
