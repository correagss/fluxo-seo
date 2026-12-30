import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a Fluxo SEO: envie o endereço do seu site e conte o que você quer alcançar no Google. Respondemos por e-mail.",
  alternates: { canonical: "/contato" },
};

const tips = [
  "O que sua empresa vende e para quem.",
  "Em quais buscas você gostaria de aparecer.",
  "O que já foi feito de SEO no site, se souber.",
];

export default function ContactPage() {
  return (
    <div className="container-page grid gap-14 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
      <div>
        <h1 className="text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl">
          Conte onde seu site está hoje
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-pretty text-muted-foreground">
          Envie o endereço do site e o que você quer alcançar. Respondemos por e-mail com os
          próximos passos.
        </p>
        <h2 className="mt-12 text-lg font-semibold">O que ajuda a contar na mensagem</h2>
        <ul className="mt-4 max-w-md list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
          {tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </div>
      <ContactForm />
    </div>
  );
}
