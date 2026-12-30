# Fluxo SEO

Site da agência Fluxo SEO, em Next.js, TypeScript, Tailwind CSS, shadcn/ui e MDX. Requer Node 22 ou superior.

```bash
npm install
cp .env.example .env.local   # preencha as variáveis
npm run dev
```

## Onde editar

- `src/app/globals.css`: cores da marca
- `src/components/sections/`: seções da Home
- `src/content/services.ts`: serviços (Home e páginas `/servicos/...`)
- `src/content/cases.ts`: cases (a seção aparece quando houver itens)
- `src/content/blog/*.mdx`: artigos; o nome do arquivo vira a URL

## Produção

Defina as variáveis de `.env.example` na hospedagem e rode `npm run build` e `npm start`.
O formulário usa Server Actions, então a hospedagem precisa executar Node.js.
