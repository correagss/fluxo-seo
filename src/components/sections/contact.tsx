import { ButtonLink } from "@/components/button-link";

export function Contact() {
  return (
    <section className="border-t py-20 lg:py-28">
      <div className="container-page flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Descubra o que está segurando seu site
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-pretty text-muted-foreground">
            Conte onde ele está hoje e o que você quer alcançar. Respondemos por e-mail com os
            próximos passos.
          </p>
        </div>
        <ButtonLink href="/contato">Pedir um diagnóstico</ButtonLink>
      </div>
    </section>
  );
}
