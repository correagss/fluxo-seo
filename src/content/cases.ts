export type Case = {
  client: string;
  summary: string;
  metric: string;
  before: string;
  after: string;
  /** Período medido, por exemplo "jan. a jun. de 2026". */
  period: string;
};

// A seção de cases só aparece na Home quando houver itens aqui.
// Publique apenas resultados reais e autorizados pelo cliente.
export const cases: Case[] = [];
