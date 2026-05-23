"use client";

import { ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

import { FlowerMark } from "./brand";

export function LandingNav() {
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed inset-x-0 top-5 z-50 flex justify-center px-4">
      <nav
        className={cn(
          "flex w-full max-w-[620px] items-center gap-2 rounded-full border border-white/70 bg-white/80 p-1.5 pr-1.5 backdrop-blur-xl transition-all duration-500 [transition-timing-function:var(--ease-soft)]",
          scrolled
            ? "shadow-[0_18px_50px_-20px_rgba(73,39,78,0.45)]"
            : "shadow-[0_10px_40px_-22px_rgba(73,39,78,0.35)]",
        )}
        style={{
          backgroundImage:
            "linear-gradient(white, white), linear-gradient(120deg, var(--blush) 0%, var(--lilac) 45%, var(--mint) 100%)",
          backgroundOrigin: "border-box",
          backgroundClip: "padding-box, border-box",
        }}
      >
        {/* Logo */}
        <a
          href="#home"
          aria-label="Nayma home"
          className="grid size-11 shrink-0 place-items-center rounded-full border border-plum/10 text-plum transition-transform duration-500 [transition-timing-function:var(--ease-soft)] hover:scale-105"
        >
          <FlowerMark className="size-5" />
        </a>

        {/* Links */}
        <div className="flex flex-1 items-center justify-center gap-1 sm:gap-3">
          {siteConfig.nav.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActive(item.href)}
                className={cn(
                  "group relative px-3 py-2 text-[0.95rem] transition-colors duration-300",
                  isActive ? "text-plum" : "text-muted hover:text-plum",
                )}
              >
                {item.title}
                <span
                  className={cn(
                    "absolute inset-x-3 -bottom-0.5 h-px origin-center scale-x-0 bg-plum/50 transition-transform duration-500 [transition-timing-function:var(--ease-soft)] group-hover:scale-x-100",
                    isActive && "scale-x-100",
                  )}
                />
              </a>
            );
          })}
        </div>

        {/* Shop Now */}
        <a
          href="#scents"
          className="group flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-mint to-mint-soft px-5 py-2.5 text-sm font-medium text-plum shadow-[0_8px_20px_-8px_rgba(143,219,172,0.9)] transition-all duration-500 [transition-timing-function:var(--ease-soft)] hover:shadow-[0_14px_28px_-10px_rgba(143,219,172,1)] hover:brightness-[1.03] active:scale-[0.97]"
        >
          <ShoppingBag className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5" />
          <span className="whitespace-nowrap">Shop Now</span>
        </a>
      </nav>
    </div>
  );
}
