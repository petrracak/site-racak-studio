# Racak Studio — Site Institucional

Site institucional multipágina da **Racak Studio**, estúdio de design estratégico e webdesign.
Next.js (App Router) + TypeScript + Tailwind, com animações de scroll (GSAP + Lenis) e
microinterações (Framer Motion).

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção (pronto p/ Vercel)
```

> Importante: não rode `npm run build` com o `npm run dev` ativo — o build reescreve a
> pasta `.next` e quebra o servidor de dev. Pare o dev antes, ou use pastas separadas.

## Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS** — tokens de design em `tailwind.config.ts` e `src/styles/tokens.ts`
- **GSAP + ScrollTrigger** — marquee reativo ao scroll, triggers
- **Lenis** — smooth scroll, integrado ao ScrollTrigger em `SmoothScroll.tsx`
- **Framer Motion** — reveals, stepper, acordeão, modal, menu, filtros
- **Lucide React** + SVGs customizados (`BrandMark`)

## Design system

- Fundo **branco** em todas as páginas (sem dark mode).
- Tipografia: **Inter** (letter-spacing -3%) + **Instrument Serif itálico** (só destaques em
  headlines, com o gradiente `#A900FF → #FF5379 → #FEB012` via `background-clip: text`).
- Paleta principal (tempero): `#AC04F9 #F84C85 #FE794F #FDAD14`.

## Estrutura

```
src/
  app/                 # rotas (App Router) — uma pasta por página
  components/
    global/            # Header, Footer, PageHero, FinalCta, ForWhom, MarqueeBand
    home/              # seções da Home
    services/          # Design/Webdesign (ServiceGrid, HowWeWork)
    portfolio/         # PortfolioGrid + ProjectModal
    contact/           # ContactForm
    legal/             # LegalPage (Termos / Privacidade)
    ui/                # primitivos (Button, Reveal, WordsReveal, Counter, Accordion,
                       #            Stepper, Marquee, ProjectCard, ImagePlaceholder...)
    brand/             # Logo, BrandMark (asterisco em SVG)
    interactions/      # CustomCursor, Magnetic
    providers/         # SmoothScroll (Lenis + ScrollTrigger)
  lib/                 # nav.ts, projects.ts, motion.ts
  styles/tokens.ts
public/images/         # assets por página (ver public/images/README.md)
```

## Placeholders — o que trocar quando os assets reais chegarem

Tudo foi construído para receber conteúdo real sem retrabalho. Ver `public/images/README.md`.

- **Logo:** `src/components/brand/Logo.tsx` (hoje SVG/texto; PNGs vão em `public/images/logo/`).
- **Imagens:** todo espaço usa `<ImagePlaceholder label="..." />` com um rótulo do que entra ali.
- **Depoimentos:** `src/components/home/SocialProof.tsx` (3 exemplos marcados como placeholder).
- **Projetos do portfólio:** `src/lib/projects.ts` (6 placeholders estruturados).
- **Envio do formulário:** `src/components/contact/ContactForm.tsx` — há um `TODO` marcando
  exatamente onde integrar o envio real (endpoint de e-mail / webhook / WhatsApp).

## ⚠️ Antes de publicar (confirmar dados)

Marcados com `TODO` no código (`src/lib/nav.ts` e no rodapé):

- **CNPJ** `51.501.811/0001-07` — o valor recebido veio sem o primeiro dígito; confirmar.
- **WhatsApp** — inserir número/link oficial.
- **E-mail** — confirmar o e-mail oficial de contato.
- **Termos de Uso** e **Política de Privacidade** — são modelos iniciais; revisar juridicamente.
```
