export const site = {
  name: "Fluxo SEO",
  title: "Fluxo SEO | Agência de SEO",
  description:
    "Agência de SEO: SEO técnico, SEO on-page e autoridade para sua empresa ser encontrada no Google por quem já procura o que você vende.",
  // Defina NEXT_PUBLIC_SITE_URL com o domínio final antes do build de produção.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
};

// Dados exibidos na política de privacidade. Preencha antes de publicar.
export const company = {
  legalName: "",
  document: "",
  privacyEmail: "",
};

export const navigation = [
  { label: "Serviços", href: "/#servicos" },
  { label: "Método", href: "/#metodo" },
  { label: "Blog", href: "/blog" },
];
