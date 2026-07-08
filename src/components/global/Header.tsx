"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "@/components/brand/Logo";
import { mainNav, primaryCta, social } from "@/lib/nav";
import { easing } from "@/styles/tokens";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Detecta scroll + se o header ainda está sobre a cena de vídeo do hero (fundo
  // preto). Enquanto estiver sobre o vídeo → header em modo escuro (texto branco).
  // A seção seguinte sobe como "cortina" por cima do hero (ver app/page.tsx),
  // então usamos o topo dessa cortina (não o fim do hero) como referência: assim
  // o header já vira claro assim que a cortina alcança a faixa do menu.
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("[data-hero-video]");
    const cover = document.querySelector<HTMLElement>("[data-hero-cover]");
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (cover) {
        setOverHero(cover.getBoundingClientRect().top > 90);
      } else if (hero) {
        setOverHero(hero.getBoundingClientRect().bottom > 90);
      } else {
        setOverHero(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const dark = overHero; // header escuro (sobre o vídeo preto)

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ease-out-expo ${
          dark
            ? "border-b border-transparent bg-transparent"
            : scrolled
              ? "border-b border-line/80 bg-canvas/80 backdrop-blur-md"
              : "border-b border-transparent bg-transparent"
        }`}
      >
        {/* Scrim sutil no topo para legibilidade sobre o vídeo */}
        {dark && (
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/50 to-transparent" aria-hidden />
        )}

        <div className="shell flex h-[72px] items-center justify-between md:h-[84px]">
          <Logo variant={dark ? "light" : "dark"} />

          <nav className="hidden items-center gap-6 lg:flex">
            {mainNav.slice(0, 7).map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-cursor="link"
                  className={`group relative text-sm font-medium transition-colors duration-300 ${
                    dark
                      ? active
                        ? "text-white"
                        : "text-white/70 hover:text-white"
                      : active
                        ? "text-ink"
                        : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px bg-brand-gradient transition-all duration-300 ease-out-expo ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={primaryCta.href}
              data-cursor="link"
              className={`group hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 md:inline-flex ${
                dark ? "bg-white text-ink hover:bg-white/90" : "bg-ink text-canvas hover:bg-brand-purple"
              }`}
            >
              {primaryCta.label}
              <span className="h-1.5 w-1.5 rounded-full bg-brand-amber transition-transform duration-300 group-hover:scale-150" />
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Abrir menu"
              className={`grid h-11 w-11 place-items-center rounded-full border transition-colors lg:hidden ${
                dark ? "border-white/30 text-white hover:border-white" : "border-line text-ink hover:border-ink"
              }`}
              data-cursor="link"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile / fullscreen com transição elaborada */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[110] bg-canvas"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 44px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            transition={{ duration: 0.6, ease: easing.outExpo }}
          >
            <div className="shell flex h-[72px] items-center justify-between md:h-[84px]">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar menu"
                className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="shell mt-6 flex flex-col">
              {mainNav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease: easing.outExpo }}
                  className="border-b border-line"
                >
                  <Link
                    href={item.href}
                    className="flex items-baseline justify-between py-4 text-3xl font-medium tracking-tightest text-ink"
                  >
                    {item.label}
                    <span className="text-xs font-normal text-ink-faint">0{i + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="shell mt-10 flex flex-col gap-4">
              <Link href={primaryCta.href} className="btn-primary w-full">
                {primaryCta.label}
              </Link>
              <div className="flex items-center justify-between text-xs text-ink-muted">
                <a href={social.instagramStudio.href} className="hover:text-ink">
                  {social.instagramStudio.label}
                </a>
                <a href={social.instagramFounder.href} className="hover:text-ink">
                  {social.instagramFounder.label}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
