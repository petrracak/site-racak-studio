import Link from "next/link";
import { Instagram, Mail, MessageCircle } from "lucide-react";
import Logo from "@/components/brand/Logo";
import { mainNav, legalNav, social, company } from "@/lib/nav";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-section-sm border-t border-line bg-canvas">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Marca + posicionamento */}
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-lg leading-body text-ink-soft">
              {company.positioning}
            </p>
            <p className="mt-8 text-sm text-ink-muted">
              Feito com atenção, não com pressa.
            </p>
          </div>

          {/* Navegação */}
          <div className="lg:col-span-3">
            <p className="eyebrow mb-5">Navegar</p>
            <ul className="space-y-3">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    data-cursor="link"
                    className="text-sm text-ink-soft transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div className="lg:col-span-4">
            <p className="eyebrow mb-5">Contato</p>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={social.instagramStudio.href} data-cursor="link" className="inline-flex items-center gap-2 text-ink-soft transition-colors hover:text-ink">
                  <Instagram className="h-4 w-4" /> {social.instagramStudio.label}
                </a>
              </li>
              <li>
                <a href={social.instagramFounder.href} data-cursor="link" className="inline-flex items-center gap-2 text-ink-soft transition-colors hover:text-ink">
                  <Instagram className="h-4 w-4" /> {social.instagramFounder.label}
                </a>
              </li>
              <li>
                <a href={social.email.href} data-cursor="link" className="inline-flex items-center gap-2 text-ink-soft transition-colors hover:text-ink">
                  <Mail className="h-4 w-4" /> {social.email.label}
                </a>
              </li>
              <li>
                {/* TODO: inserir link/número oficial de WhatsApp */}
                <a href={social.whatsapp.href} data-cursor="link" className="inline-flex items-center gap-2 text-ink-soft transition-colors hover:text-ink">
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider my-12" />

        {/* Informações legais */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-1 text-xs text-ink-muted">
            <p>
              <span className="text-ink-soft">Razão social:</span> {company.legalName}
            </p>
            <p>
              {/* TODO: confirmar CNPJ antes de publicar */}
              <span className="text-ink-soft">CNPJ:</span> {company.cnpj}
            </p>
            <p>© {year} {company.name}. Todos os direitos reservados.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-muted">
            {legalNav.map((item) => (
              <Link key={item.href} href={item.href} data-cursor="link" className="transition-colors hover:text-ink">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
