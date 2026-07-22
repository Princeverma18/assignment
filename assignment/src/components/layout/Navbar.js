"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import Container from "@/components/ui/Container";
import { navLinks } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState(navLinks[0].href);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
      <Container className="flex h-18 items-center justify-between py-4">
        <a href="#home" className="shrink-0" onClick={() => setActiveHref("#home")}>
          <Image
            src="/images/logo.webp"
            alt="Accredian"
            width={358}
            height={105}
            className="h-8 w-auto"
            priority
          />
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setActiveHref(link.href)}
              className={
                activeHref === link.href
                  ? "border-b-[3px] border-blue-600 pb-1 text-base font-semibold text-blue-600"
                  : "text-base font-normal text-black transition-colors hover:text-blue-600"
              }
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex items-center justify-center rounded-md p-2 text-slate-700 lg:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </Container>

      {open && (
        <div className="absolute right-6 top-full z-50 mt-3 flex w-64 flex-col gap-1 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-900/10 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={
                activeHref === link.href
                  ? "rounded-lg px-2 py-2 text-base font-semibold text-blue-600"
                  : "rounded-lg px-2 py-2 text-base font-normal text-slate-700 hover:bg-slate-50 hover:text-blue-600"
              }
              onClick={() => {
                setActiveHref(link.href);
                setOpen(false);
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
