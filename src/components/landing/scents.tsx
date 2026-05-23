"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

import { Reveal } from "./reveal";

const PRODUCTS = [
  { id: "perfume", src: "/images/scent-perfume.png", alt: "Radiance Elixir eau de parfum" },
  { id: "candle", src: "/images/scent-candle.png", alt: "Nayma scented lavender candle" },
  { id: "cologne", src: "/images/scent-cologne.png", alt: "Nayma cologne" },
];

const CAPTION = "AHA Brightening Exfoliant Cleanser/Face Wash";

export function Scents() {
  const [start, setStart] = useState(0);
  const len = PRODUCTS.length;
  const slots = [0, 1, 2].map((s) => PRODUCTS[(start + s) % len]);

  const move = (dir: number) => setStart((s) => (s + dir + len) % len);

  return (
    <section id="scents" className="relative px-6 py-24">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="display-title text-3xl sm:text-[2.4rem]">For Scents That Last</h2>
        <p className="mt-3 font-display text-xl tracking-[0.2em] text-plum-500">
          THE VEIL COLLECTION
        </p>
      </Reveal>

      <Reveal delay={120} className="mx-auto mt-14 max-w-5xl">
        <div className="flex items-center justify-center gap-6 sm:gap-10">
          {slots.map((product, slot) => {
            const isCenter = slot === 1;
            return (
              <article
                key={product.id}
                className={cn(
                  "group relative flex flex-col items-center rounded-[28px] bg-white/70 backdrop-blur-sm transition-all duration-700 [transition-timing-function:var(--ease-soft)]",
                  isCenter
                    ? "z-10 w-[300px] -translate-y-4 p-6 shadow-[0_40px_80px_-40px_rgba(73,39,78,0.4)]"
                    : "hidden w-[250px] p-5 opacity-90 shadow-[0_30px_60px_-40px_rgba(73,39,78,0.3)] hover:-translate-y-2 sm:flex",
                )}
              >
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    key={product.id}
                    src={product.src}
                    alt={product.alt}
                    fill
                    sizes="300px"
                    className="animate-[fadeIn_0.7s_var(--ease-soft)] object-contain drop-shadow-[0_24px_24px_rgba(73,39,78,0.18)] transition-transform duration-700 [transition-timing-function:var(--ease-soft)] group-hover:scale-105"
                  />
                </div>
                <p className="mt-4 max-w-[180px] text-center text-[0.62rem] uppercase leading-relaxed tracking-[0.18em] text-muted">
                  {CAPTION}
                </p>
              </article>
            );
          })}
        </div>
      </Reveal>

      {/* Controls */}
      <Reveal delay={200} className="mt-12 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="Previous scent"
          className="grid size-12 place-items-center rounded-full bg-white/70 text-plum shadow-[0_12px_30px_-14px_rgba(73,39,78,0.5)] backdrop-blur transition-all duration-500 [transition-timing-function:var(--ease-soft)] hover:-translate-x-0.5 hover:bg-white active:scale-90"
        >
          <ArrowLeft className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => move(1)}
          aria-label="Next scent"
          className="grid size-12 place-items-center rounded-full bg-plum text-cream shadow-[0_14px_30px_-12px_rgba(73,39,78,0.8)] transition-all duration-500 [transition-timing-function:var(--ease-soft)] hover:translate-x-0.5 hover:bg-plum-700 active:scale-90"
        >
          <ArrowRight className="size-4" />
        </button>
      </Reveal>
    </section>
  );
}
