"use client";

import Link from "next/link";
import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";

const fields = [
  { name: "name", label: "Nome", type: "text", autoComplete: "name", required: true },
  { name: "email", label: "E-mail", type: "email", autoComplete: "email", required: true },
  { name: "website", label: "Site (opcional)", type: "text", autoComplete: "url", required: false },
] as const;

const controlClass =
  "mt-2 w-full rounded-lg border border-input bg-card px-4 py-3 text-base outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 aria-invalid:border-destructive";

const initialState: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initialState);

  if (state.status === "success") {
    return (
      <p role="status" className="self-start rounded-lg border border-primary bg-card p-6 text-lg">
        {state.message}
      </p>
    );
  }

  const errorProps = (name: keyof NonNullable<ContactState["errors"]>) => ({
    "aria-invalid": state.errors?.[name] ? true : undefined,
    "aria-describedby": state.errors?.[name] ? `${name}-error` : undefined,
  });

  const errorText = (name: keyof NonNullable<ContactState["errors"]>) =>
    state.errors?.[name] && (
      <p id={`${name}-error`} className="mt-2 text-sm text-destructive">
        {state.errors[name][0]}
      </p>
    );

  return (
    <form action={action} className="space-y-6">
      {fields.map(({ name, label, ...input }) => (
        <div key={name}>
          <label htmlFor={name} className="text-sm font-medium">
            {label}
          </label>
          <input
            id={name}
            name={name}
            defaultValue={state.values?.[name]}
            className={controlClass}
            {...input}
            {...errorProps(name)}
          />
          {errorText(name)}
        </div>
      ))}
      <div>
        <label htmlFor="message" className="text-sm font-medium">
          Mensagem
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          minLength={10}
          maxLength={3000}
          defaultValue={state.values?.message}
          className={controlClass}
          {...errorProps("message")}
        />
        {errorText("message")}
      </div>
      <div hidden>
        <label htmlFor="company">Não preencha este campo</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Usamos seus dados apenas para responder ao contato. Veja a{" "}
        <Link
          href="/politica-de-privacidade"
          className="text-foreground underline underline-offset-4"
        >
          política de privacidade
        </Link>
        .
      </p>
      <Button type="submit" disabled={pending} className="h-12 px-6 text-base">
        {pending ? "Enviando…" : "Enviar mensagem"}
      </Button>
      <p role="alert" className="text-sm text-destructive empty:hidden">
        {state.message}
      </p>
    </form>
  );
}
