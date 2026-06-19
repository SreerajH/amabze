"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/business";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the mobile overlay is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "bg-surface/95 border-b border-hairline backdrop-blur"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-content items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-text"
          aria-label="Amabze — back to top"
        >
          Amabze<span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-mono text-[0.8125rem] uppercase tracking-[0.08em] text-muted transition-colors hover:text-text"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-md bg-accent px-4 py-2 font-mono text-[0.8125rem] font-semibold uppercase tracking-[0.06em] text-ink transition-transform hover:-translate-y-0.5 md:inline-block"
        >
          Get a Quote
        </a>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-text md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
    </header>

    {/* Mobile full-screen overlay menu — kept outside <header> so its
        fixed positioning is relative to the viewport, not the
        backdrop-blur containing block. */}
    {open && (
      <div className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col bg-ink px-5 pt-8 md:hidden">
        <ul className="flex flex-col gap-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block border-b border-hairline py-4 font-display text-2xl text-text"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="mt-8 rounded-md bg-accent px-5 py-4 text-center font-mono text-sm font-semibold uppercase tracking-[0.06em] text-ink"
        >
          Get a Quote
        </a>
      </div>
    )}
    </>
  );
}
