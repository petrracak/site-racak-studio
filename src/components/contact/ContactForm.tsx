"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { easing } from "@/styles/tokens";

type Fields = {
  nome: string;
  email: string;
  whatsapp: string;
  negocio: string;
  demanda: string;
  mensagem: string;
};

const empty: Fields = { nome: "", email: "", whatsapp: "", negocio: "", demanda: "", mensagem: "" };

export default function ContactForm() {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  const set = (k: keyof Fields, v: string) => {
    setValues((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const validate = () => {
    const e: Partial<Record<keyof Fields, string>> = {};
    if (!values.nome.trim()) e.nome = "Informe o seu nome.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = "Informe um e-mail válido.";
    if (!values.whatsapp.trim()) e.whatsapp = "Informe um WhatsApp para contato.";
    if (!values.demanda) e.demanda = "Selecione a principal demanda.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("sending");

    // TODO: integrar o envio real aqui (endpoint de e-mail, webhook ou API
    // de WhatsApp). Ex.: await fetch("/api/contato", { method: "POST", body: JSON.stringify(values) })
    // Por ora, simula envio bem-sucedido no front-end.
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("success");
  };

  const inputCls =
    "w-full rounded-xl border border-line bg-canvas px-4 py-3.5 text-base text-ink outline-none transition-colors duration-200 placeholder:text-ink-faint focus:border-ink";

  return (
    <div className="relative rounded-3xl border border-line p-6 md:p-8">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easing.outExpo }}
            className="flex flex-col items-start py-8"
          >
            <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-gradient text-canvas">
              <Check className="h-6 w-6" strokeWidth={2.5} />
            </span>
            <h3 className="mt-6 text-2xl font-semibold text-ink">Mensagem enviada.</h3>
            <p className="mt-3 max-w-md text-base leading-body text-ink-soft">
              Recebemos o seu contato. Você recebe um retorno em até 24 horas com os próximos passos.
              Se preferir, chame a gente direto pelos outros canais ao lado.
            </p>
            <button
              type="button"
              onClick={() => {
                setValues(empty);
                setStatus("idle");
              }}
              className="mt-8 text-sm font-medium text-ink underline underline-offset-4"
            >
              Enviar outra mensagem
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid gap-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Nome" error={errors.nome}>
                <input className={inputCls} value={values.nome} onChange={(e) => set("nome", e.target.value)} placeholder="Seu nome" />
              </Field>
              <Field label="E-mail" error={errors.email}>
                <input type="email" className={inputCls} value={values.email} onChange={(e) => set("email", e.target.value)} placeholder="voce@email.com" />
              </Field>
              <Field label="WhatsApp" error={errors.whatsapp}>
                <input className={inputCls} value={values.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} placeholder="(00) 00000-0000" />
              </Field>
              <Field label="Nome do negócio ou marca">
                <input className={inputCls} value={values.negocio} onChange={(e) => set("negocio", e.target.value)} placeholder="Sua marca" />
              </Field>
            </div>

            <Field label="Principal demanda" error={errors.demanda}>
              <select
                className={`${inputCls} appearance-none`}
                value={values.demanda}
                onChange={(e) => set("demanda", e.target.value)}
              >
                <option value="">Selecione uma opção</option>
                <option value="design">Design</option>
                <option value="webdesign">Webdesign</option>
                <option value="parceria">Parceria mensal</option>
              </select>
            </Field>

            <Field label="Mensagem">
              <textarea
                rows={4}
                className={`${inputCls} resize-none`}
                value={values.mensagem}
                onChange={(e) => set("mensagem", e.target.value)}
                placeholder="Conte um pouco sobre o momento atual do seu negócio e as demandas que você tem hoje."
              />
            </Field>

            <button
              type="submit"
              disabled={status === "sending"}
              className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-medium text-canvas transition-colors duration-300 hover:bg-brand-purple disabled:opacity-70"
              data-cursor="link"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Enviando...
                </>
              ) : (
                "Enviar mensagem"
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-ink-soft">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-brand-pink">{error}</span>}
    </label>
  );
}
