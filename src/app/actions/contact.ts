"use server";

import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome.").max(100, "Use até 100 caracteres."),
  email: z.email("Informe um e-mail válido.").max(200, "Use até 200 caracteres."),
  website: z.string().trim().max(200, "Use até 200 caracteres."),
  message: z
    .string()
    .trim()
    .min(10, "Escreva pelo menos 10 caracteres.")
    .max(3000, "Use até 3.000 caracteres."),
});

type Field = keyof z.infer<typeof contactSchema>;

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<Field, string[]>>;
  values?: Record<Field, string>;
};

const failure = "Não foi possível enviar sua mensagem. Tente novamente em alguns minutos.";
const success: ContactState = {
  status: "success",
  message: "Mensagem enviada. Vamos responder no e-mail informado.",
};

export async function sendContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const text = (name: string) => {
    const value = formData.get(name);
    return typeof value === "string" ? value : "";
  };

  // Campo invisível para pessoas: se veio preenchido, é um robô.
  if (text("company")) return success;

  const values = {
    name: text("name"),
    email: text("email").trim(),
    website: text("website"),
    message: text("message"),
  };

  const result = contactSchema.safeParse(values);
  if (!result.success) {
    return { status: "error", errors: z.flattenError(result.error).fieldErrors, values };
  }

  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) {
    console.error("Contato: configure RESEND_API_KEY, CONTACT_FROM e CONTACT_TO.");
    return { status: "error", message: failure, values };
  }

  const { name, email, website, message } = result.data;

  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: CONTACT_FROM,
      to: CONTACT_TO,
      replyTo: email,
      subject: `Novo contato pelo site: ${name.replace(/\s+/g, " ")}`,
      text: `Nome: ${name}\nE-mail: ${email}\nSite: ${website || "não informado"}\n\n${message}`,
    });
    if (error) throw error;
  } catch (error) {
    console.error("Contato: falha no envio.", error);
    return { status: "error", message: failure, values };
  }

  return success;
}
