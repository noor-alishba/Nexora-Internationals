"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, site } from "@/data/site";
import Button from "@/components/ui/Button";
import SoundToggle from "@/components/ui/SoundToggle";
import { WhatsAppBadge } from "@/components/ui/WhatsAppIcon";
import { cn } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      setHidden(y > 320 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop(); else window.__lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
          scrolled || open ? "bg-navy-950/85 shadow-[0_10px_40px_-20px_rgba(0,0,0,.6)] backdrop-blur-xl" : "bg-transparent",
        )}
      >
        {/* red · white · blue signature bar */}
        <div aria-hidden className="flex h-[3px] w-full">
          <span className="flex-[3] bg-red" />
          <span className="flex-1 bg-white" />
          <span className="flex-[2] bg-blue-500" />
        </div>
        <div className="container-site flex h-[78px] items-center justify-between gap-6">
          <Link href="/" aria-label={`${site.name} — home`} className="relative z-10 shrink-0" data-sound="click">
            <Image src="/images/nexora-wordmark-white.png" alt={site.name} width={640} height={115} priority className="h-7 w-auto md:h-8" />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1.5 backdrop-blur">
              {navLinks.map((l) => (
                <li key={l.href} className="relative">
                  <Link
                    href={l.href}
                    data-sound-hover
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={cn(
                      "relative z-10 block rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      isActive(l.href) ? "text-white" : "text-white/70 hover:text-white",
                    )}
                  >
                    {l.label}
                  </Link>
                  {isActive(l.href) && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-red" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <SoundToggle className="border-white/15 text-white/80 hover:border-white/40" />
            <a
              href={site.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat with us on WhatsApp (${site.contact.whatsapp})`}
              title="Chat on WhatsApp"
              className="group relative z-10 hidden sm:block"
            >
              <WhatsAppBadge className="relative h-11 w-11 shadow-[0_8px_24px_-8px_rgba(37,211,102,.8)] transition-transform duration-300 group-hover:scale-105" />
            </a>
            <div className="hidden lg:block">
              <Button href="/contact" sound="cta" className="px-5 py-3 text-sm">Start a Project</Button>
            </div>
            <button
              type="button"
              className="relative z-10 grid h-11 w-11 place-items-center rounded-full bg-red text-white lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              data-sound={open ? "close" : "open"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-5">
                <span className={cn("absolute left-0 h-[2px] w-5 bg-white transition-all duration-300", open ? "top-[5px] rotate-45" : "top-0")} />
                <span className={cn("absolute left-0 h-[2px] w-5 bg-white transition-all duration-300", open ? "top-[5px] -rotate-45" : "top-[10px]")} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 overflow-y-auto bg-navy-950 lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 44px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-60" />
            <nav aria-label="Mobile" className="container-site relative flex min-h-full flex-col justify-between pb-10 pt-32">
              <ul className="space-y-1">
                {navLinks.map((l, i) => (
                  <motion.li key={l.href} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.06, ease: [0.16, 1, 0.3, 1], duration: 0.6 }}>
                    <Link href={l.href} className="group flex items-baseline gap-4 border-b border-white/10 py-4" aria-current={isActive(l.href) ? "page" : undefined}>
                      <span className="font-mono text-xs text-red">0{i + 1}</span>
                      <span className={cn("font-display text-4xl font-bold tracking-tight sm:text-5xl", isActive(l.href) ? "text-red" : "text-white")}>{l.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-10 space-y-2 text-white/70">
                <a href={`mailto:${site.contact.email}`} className="block">{site.contact.email}</a>
                <a href={`tel:${site.contact.phoneHref}`} className="block">{site.contact.phone}</a>
                <a href={site.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 pt-2 text-white">
                  <WhatsAppBadge className="h-9 w-9" /> Chat on WhatsApp
                </a>
                <div className="pt-5"><Button href="/contact" sound="cta">Start a Project</Button></div>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
