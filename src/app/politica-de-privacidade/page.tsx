import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { formatDate } from "@/lib/posts";
import { company, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description:
    "Saiba quais dados a Fluxo SEO coleta neste site, para que são usados, com quem são compartilhados e como exercer seus direitos.",
  alternates: { canonical: "/politica-de-privacidade" },
};

// Atualize a data sempre que mudar o texto.
const updatedAt = "2026-12-29";

const linkClass = "text-primary underline underline-offset-4";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12 space-y-4 leading-relaxed text-foreground/85 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:marker:text-primary">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h2>
      {children}
    </section>
  );
}

function PrivacyContact() {
  return company.privacyEmail ? (
    <a href={`mailto:${company.privacyEmail}`} className={linkClass}>
      {company.privacyEmail}
    </a>
  ) : (
    <Link href="/contato" className={linkClass}>
      formulário de contato
    </Link>
  );
}

export default function PrivacyPage() {
  return (
    <article className="container-page max-w-3xl py-16 lg:py-24">
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        Política de privacidade
      </h1>
      <p className="mt-4 text-sm text-muted-foreground">
        Atualizada em <time dateTime={updatedAt}>{formatDate(updatedAt)}</time>
      </p>
      <p className="mt-8 text-lg leading-relaxed text-pretty">
        Usamos os dados que você envia pelo formulário para responder ao seu contato. Não vendemos
        esses dados e não usamos cookies de publicidade ou de análise neste site.
      </p>

      <Section title="Quem é responsável pelos dados">
        <p>
          Conforme a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018), a controladora dos
          dados pessoais tratados neste site é {company.legalName || site.name}
          {company.document && `, CNPJ ${company.document}`}.
        </p>
      </Section>

      <Section title="Quais dados coletamos">
        <ul>
          <li>
            <strong>Formulário de contato:</strong> nome, e-mail, endereço do site (opcional) e o
            conteúdo da mensagem.
          </li>
          <li>
            <strong>Registros técnicos:</strong> o servidor de hospedagem pode registrar dados de
            acesso, como endereço IP, data, hora e navegador.
          </li>
        </ul>
        <p>Não envie senhas, documentos ou dados sensíveis pelo formulário.</p>
      </Section>

      <Section title="Para que usamos">
        <ul>
          <li>
            <strong>Responder ao contato e preparar uma proposta.</strong> A base legal são os
            procedimentos preliminares a um contrato, feitos a seu pedido (art. 7º, V, da LGPD).
          </li>
          <li>
            <strong>Manter o site seguro e funcionando.</strong> A base legal é o legítimo
            interesse (art. 7º, IX, da LGPD).
          </li>
        </ul>
      </Section>

      <Section title="Com quem compartilhamos">
        <p>
          Contamos com fornecedores que tratam os dados para prestar serviços a nós: a hospedagem
          do site, o Resend, que entrega as mensagens do formulário, e o nosso provedor de e-mail.
        </p>
        <p>
          Alguns deles podem armazenar dados fora do Brasil, inclusive nos Estados Unidos. Também
          podemos compartilhar dados quando a lei ou uma ordem judicial exigir.
        </p>
      </Section>

      <Section title="Por quanto tempo guardamos">
        <p>
          Guardamos as mensagens por até 12 meses após o último contato. Se você se tornar cliente,
          ou se a lei exigir, mantemos os dados pelo prazo necessário ao contrato e às obrigações
          legais.
        </p>
      </Section>

      <Section title="Quais são os seus direitos">
        <p>Você pode pedir, sem custo:</p>
        <ul>
          <li>a confirmação de que tratamos seus dados e o acesso a eles;</li>
          <li>a correção de dados incompletos ou desatualizados;</li>
          <li>a exclusão, a anonimização ou o bloqueio, nos casos previstos em lei;</li>
          <li>a portabilidade e informações sobre o compartilhamento;</li>
          <li>a oposição a um tratamento que descumpra a LGPD.</li>
        </ul>
        <p>
          Faça o pedido pelo <PrivacyContact />. Podemos solicitar informações para confirmar sua
          identidade. Você também pode reclamar à{" "}
          <a href="https://www.gov.br/anpd/pt-br" className={linkClass}>
            Autoridade Nacional de Proteção de Dados (ANPD)
          </a>
          .
        </p>
      </Section>

      <Section title="Mudanças nesta política">
        <p>
          Se mudarmos a forma de tratar os dados, atualizaremos esta página e a data no início do
          texto.
        </p>
      </Section>
    </article>
  );
}
