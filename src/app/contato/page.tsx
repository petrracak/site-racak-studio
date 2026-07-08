import type { Metadata } from "next";
import { Instagram, Mail, MessageCircle } from "lucide-react";
import PageHero from "@/components/global/PageHero";
import Eyebrow from "@/components/ui/Eyebrow";
import Stepper, { type Step } from "@/components/ui/Stepper";
import ContactForm from "@/components/contact/ContactForm";
import FinalCta from "@/components/global/FinalCta";
import { social } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Conte sobre o momento atual do seu negócio e as demandas que você tem hoje. A Racak Studio responde com os próximos passos em até 24 horas.",
};

const steps: Step[] = [
  { title: "Retorno em até 24 horas", text: "Você recebe um retorno com os próximos passos." },
  { title: "Call de alinhamento", text: "Se fizer sentido, agendamos uma call de alinhamento de 30 minutos." },
  { title: "Proposta formal", text: "Depois da call, enviamos a proposta formal, sem compromisso." },
];

const channels = [
  { icon: MessageCircle, label: "WhatsApp", value: "Canal oficial, informado após o primeiro contato.", href: social.whatsapp.href },
  { icon: Instagram, label: "Instagram", value: "@racakstudio · @petr_racak", href: social.instagramStudio.href },
  { icon: Mail, label: "E-mail", value: social.email.label, href: social.email.href },
];

export default function ContatoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contato"
        tokens={[{ text: "Vamos conversar sobre o seu" }, { text: "negócio?", accent: true }]}
        subheadline="Conte um pouco sobre o momento atual do seu negócio e as demandas que você tem hoje. A gente responde com os próximos passos em até 24 horas."
      />

      <section className="py-section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Formulário de contato</Eyebrow>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <div className="lg:col-span-5">
            <Eyebrow>Outros canais</Eyebrow>
            <p className="mt-6 text-lg leading-body text-ink-soft">
              Prefere falar direto? Escolha o canal que for mais confortável:
            </p>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {channels.map((c, i) => {
                const Icon = c.icon;
                return (
                  <li key={i}>
                    <a
                      href={c.href}
                      data-cursor="link"
                      className="group flex items-center gap-4 py-5 transition-colors"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#f5f5f6] text-ink transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-canvas">
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                      </span>
                      <span>
                        <span className="block text-sm font-medium text-ink">{c.label}</span>
                        <span className="block text-sm text-ink-muted">{c.value}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-12">
              <Eyebrow>O que esperar depois do primeiro contato</Eyebrow>
              <div className="mt-8">
                <Stepper steps={steps} variant="simple" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCta
        tokens={[{ text: "Quero falar com a" }, { text: "Racak Studio.", accent: true }]}
        ctaLabel="Quero falar com a Racak Studio"
        ctaHref="#"
      />
    </>
  );
}
