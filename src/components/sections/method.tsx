const steps = [
  {
    title: "Diagnóstico",
    description: "Analisamos seu site, seus concorrentes e as buscas do seu mercado.",
  },
  {
    title: "Plano",
    description: "Você recebe uma lista de prioridades, com o motivo e o esforço de cada uma.",
  },
  {
    title: "Execução",
    description: "Implementamos as correções e otimizamos as páginas, começando pelo maior impacto.",
  },
  {
    title: "Medição",
    description: "Acompanhamos posições, cliques e contatos, e ajustamos o plano com os dados.",
  },
];

export function Method() {
  return (
    <section id="metodo" className="border-t bg-card py-20 lg:py-28">
      <div className="container-page">
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Do diagnóstico ao resultado, você sabe o que está sendo feito
        </h2>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map(({ title, description }, index) => (
            <li key={title}>
              <span aria-hidden="true" className="text-2xl font-semibold text-primary tabular-nums">
                {index + 1}
              </span>
              <h3 className="mt-3 text-xl font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-pretty text-muted-foreground">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
