/** Estrutura de navegação central — usada por Header, Footer e menu mobile. */

export type NavItem = {
  label: string;
  href: string;
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Design", href: "/design" },
  { label: "Webdesign", href: "/webdesign" },
  { label: "Parceria Studio", href: "/parceria-studio" },
  { label: "Portfólio", href: "/portfolio" },
  { label: "Sobre Nós", href: "/sobre" },
  { label: "FAQ", href: "/faq" },
  { label: "Contato", href: "/contato" },
];

export const legalNav: NavItem[] = [
  { label: "Termos de Uso", href: "/termos-de-uso" },
  { label: "Política de Privacidade", href: "/politica-de-privacidade" },
];

export const social = {
  instagramStudio: { label: "@racakstudio", href: "https://instagram.com/racakstudio" },
  instagramFounder: { label: "@petr_racak", href: "https://instagram.com/petr_racak" },
  // TODO: confirmar dados finais antes de publicar.
  email: { label: "contato@racakstudio.com.br", href: "mailto:contato@racakstudio.com.br" },
  whatsapp: { label: "WhatsApp", href: "#" }, // TODO: inserir número oficial
  site: { label: "racakstudio.com.br", href: "https://racakstudio.com.br" },
};

export const company = {
  name: "Racak Studio",
  legalName: "Racak Studio LTDA",
  // TODO: confirmar CNPJ antes de publicar (valor recebido veio sem o 1º dígito).
  cnpj: "51.501.811/0001-07",
  positioning: "Estúdio de design estratégico e webdesign para negócios que precisam vender mais.",
};

export const primaryCta = { label: "Falar com o estúdio", href: "/contato" };
