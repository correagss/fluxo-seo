type Item = { title: string; description: string };

export type Service = {
  slug: string;
  title: string;
  /** Resumo exibido na Home e nos links entre serviços. */
  description: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  signs: string[];
  includes: Item[];
  questions: Item[];
};

export const services: Service[] = [
  {
    slug: "seo-tecnico",
    title: "SEO técnico",
    description:
      "Corrigimos o que impede o Google de rastrear, entender e indexar seu site, da velocidade à arquitetura das páginas.",
    metaTitle: "SEO técnico: rastreamento, indexação e velocidade",
    metaDescription:
      "Serviço de SEO técnico: correção de indexação, velocidade, arquitetura e dados estruturados para o Google encontrar e entender seu site.",
    headline: "SEO técnico para o Google encontrar e entender seu site",
    intro:
      "Um bom conteúdo não aparece na busca se o Google não consegue acessá-lo. Encontramos os bloqueios, corrigimos por ordem de impacto e conferimos se a correção funcionou.",
    signs: [
      "Páginas importantes não aparecem no Google, nem quando você busca pelo título exato.",
      "O site demora a abrir, principalmente no celular.",
      "As visitas caíram depois de uma reformulação ou troca de domínio.",
      "O Search Console mostra erros que ninguém sabe explicar.",
    ],
    includes: [
      {
        title: "Rastreamento e indexação",
        description: "Revisão de robots.txt, sitemap, URLs canônicas, redirecionamentos e páginas com erro.",
      },
      {
        title: "Velocidade",
        description: "Melhoria das Core Web Vitals, as métricas do Google para carregamento, resposta e estabilidade.",
      },
      {
        title: "Arquitetura",
        description: "Organização de URLs, menus e níveis para que as páginas principais fiquem a poucos cliques.",
      },
      {
        title: "Dados estruturados",
        description: "Marcação que ajuda o Google a identificar sua empresa, seus serviços e seus artigos.",
      },
    ],
    questions: [
      {
        title: "Preciso refazer meu site?",
        description:
          "Na maioria das vezes, não. Refazer só vale a pena quando a plataforma impede as correções necessárias, e o diagnóstico mostra se esse é o caso.",
      },
      {
        title: "Quanto tempo leva para ver efeito?",
        description:
          "Depende de quando o Google volta a rastrear as páginas, o que pode levar de alguns dias a várias semanas. Acompanhamos esse processo pelo Search Console.",
      },
    ],
  },
  {
    slug: "seo-on-page",
    title: "SEO on-page",
    description:
      "Otimizamos títulos, textos, imagens e links internos para que cada página responda ao que seu cliente pesquisa.",
    metaTitle: "SEO on-page: otimização de páginas e conteúdo",
    metaDescription:
      "Serviço de SEO on-page: pesquisa de palavras-chave, títulos, textos e links internos para cada página responder ao que seu cliente pesquisa.",
    headline: "SEO on-page para cada página responder a uma busca",
    intro:
      "Descobrimos como seu cliente pesquisa e ajustamos as páginas para responder a essas buscas com clareza, tanto para quem lê quanto para o Google.",
    signs: [
      "O site aparece para o nome da empresa, mas não para o que ela vende.",
      "Suas páginas aparecem na busca e recebem poucos cliques.",
      "Várias páginas tratam do mesmo assunto e disputam a mesma posição.",
      "As pessoas entram no site e saem sem entrar em contato.",
    ],
    includes: [
      {
        title: "Pesquisa de palavras-chave",
        description: "Levantamento dos termos que seu cliente usa e da intenção por trás de cada um.",
      },
      {
        title: "Títulos e descrições",
        description: "Textos que explicam a página e dão um motivo para clicar no resultado da busca.",
      },
      {
        title: "Conteúdo da página",
        description: "Revisão de textos, subtítulos e imagens para responder à busca e conduzir ao contato.",
      },
      {
        title: "Links internos",
        description: "Ligações entre páginas relacionadas, para orientar o visitante e destacar o que importa.",
      },
    ],
    questions: [
      {
        title: "Vocês repetem a palavra-chave no texto?",
        description:
          "Não. Repetir termos em excesso prejudica a leitura e contraria as políticas de spam do Google. O termo entra onde ajuda a entender o assunto.",
      },
      {
        title: "É preciso criar páginas novas?",
        description:
          "Só quando existe uma busca relevante que nenhuma página atual responde. Antes disso, melhoramos o que já está publicado.",
      },
    ],
  },
  {
    slug: "autoridade",
    title: "Autoridade",
    description:
      "Conquistamos menções e links em sites relevantes do seu setor, sem comprar pacotes de backlinks.",
    metaTitle: "Autoridade de site: links e menções relevantes",
    metaDescription:
      "Construção de autoridade para SEO: análise de backlinks, conteúdo que merece ser citado e contato com sites relevantes do seu setor.",
    headline: "Autoridade para seu site ser citado por quem importa",
    intro:
      "Links de outros sites ajudam o Google a descobrir páginas e a avaliar a relevância delas. Buscamos citações em sites que seu cliente também lê, com conteúdo que justifica o link.",
    signs: [
      "Seu site está bem otimizado, mas concorrentes mais citados continuam à frente.",
      "Quase nenhum site do seu setor menciona sua empresa.",
      "Alguém comprou backlinks no passado e você não sabe o efeito disso.",
      "Sua empresa já foi citada em portais, mas sem link para o site.",
    ],
    includes: [
      {
        title: "Análise de backlinks",
        description: "Levantamento de quem já aponta para você e para seus concorrentes, com a qualidade de cada link.",
      },
      {
        title: "Conteúdo citável",
        description: "Guias, dados e materiais úteis que dão a outros sites um motivo para mencionar sua empresa.",
      },
      {
        title: "Contato com sites do setor",
        description: "Abordagem de portais, blogs e parceiros que falam com o mesmo público que você.",
      },
      {
        title: "Recuperação de menções",
        description: "Pedido de link a quem já citou sua empresa e correção de links que apontam para páginas quebradas.",
      },
    ],
    questions: [
      {
        title: "Por que não comprar um pacote de backlinks?",
        description:
          "Comprar links para melhorar posições viola as políticas de spam do Google. Os links podem ser ignorados ou levar o site a perder posições.",
      },
      {
        title: "Quantos links vou receber por mês?",
        description:
          "Não prometemos uma quantidade, porque a decisão de publicar é de outros sites. Você acompanha os contatos feitos e os links conquistados.",
      },
    ],
  },
];
