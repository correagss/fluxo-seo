import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <div className="container-page py-28">
      <h1 className="text-4xl font-semibold tracking-tight">Página não encontrada</h1>
      <p className="mt-4 text-muted-foreground">O endereço pode ter mudado ou não existir mais.</p>
      <ButtonLink href="/" className="mt-8">
        Ir para a página inicial
      </ButtonLink>
    </div>
  );
}
