"use client";

import { ArrowLeft, ArrowRight, ChevronRight, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

import { Reveal } from "./reveal";

const FILTERS = ["Quiet Favorites", "Perfums", "Scented Candles", "Skin Care"];

const PRODUCTS = [
  { id: "facewash", src: "/images/fav-facewash.png", alt: "Fluide hydration cream pump" },
  { id: "serum", src: "/images/fav-serum.png", alt: "Hydra balance serum dropper" },
  { id: "candle", src: "/images/fav-candle.png", alt: "Scented lavender candle" },
];

const CAPTION = "AHA Brightening Exfoliant Cleanser/Face Wash";

export function Favorites() {
  const [activeFilter, setActiveFilter] = useState(0);
  const [start, setStart] = useState(0);
  const len = PRODUCTS.length;
  const slots = [0, 1, 2].map((s) => PRODUCTS[(start + s) % len]);
  const move = (dir: number) => setStart((s) => (s + dir + len) % len);

  return (
    <section className="relative px-6 py-24">
      <div className="relative mx-auto max-w-[1180px]">
        {/* Side navigation arrows */}
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="Previous products"
          className="absolute -left-2 top-[58%] z-20 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-plum shadow-[0_12px_30px_-14px_rgba(73,39,78,0.5)] backdrop-blur transition-all duration-500 [transition-timing-function:var(--ease-soft)] hover:-translate-x-1 hover:-translate-y-1/2 hover:bg-white active:scale-90 lg:grid"
        >
          <ArrowLeft className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => move(1)}
          aria-label="Next products"
          className="absolute -right-2 top-[58%] z-20 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-plum text-cream shadow-[0_14px_30px_-12px_rgba(73,39,78,0.8)] transition-all duration-500 [transition-timing-function:var(--ease-soft)] hover:right-[-12px] hover:-translate-y-1/2 hover:bg-plum-700 active:scale-90 lg:grid"
        >
          <ArrowRight className="size-4" />
        </button>

        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-8 lg:pl-10">
          {/* Filters */}
          <Reveal className="w-full shrink-0 lg:w-[190px] lg:pt-28">
            <p className="text-lg uppercase tracking-[0.22em] text-plum">Fliters</p>
            <ul className="mt-6 space-y-1">
              {FILTERS.map((label, i) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => setActiveFilter(i)}
                    className={cn(
                      "group flex w-full items-center justify-between border-b border-plum/12 py-3 text-xs uppercase tracking-[0.14em] transition-colors duration-300",
                      activeFilter === i ? "text-plum" : "text-muted hover:text-plum",
                    )}
                  >
                    {label}
                    <ChevronRight
                      className={cn(
                        "size-3.5 transition-transform duration-500 [transition-timing-function:var(--ease-soft)]",
                        activeFilter === i ? "translate-x-0.5" : "group-hover:translate-x-0.5",
                      )}
                    />
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Cards */}
          <div className="flex-1">
            <Reveal>
              <h2 className="display-title mb-10 text-center text-3xl sm:text-[2.6rem]">
                Quiet Favorites
              </h2>
            </Reveal>

            <Reveal delay={120}>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {slots.map((product) => (
                  <article
                    key={product.id}
                    className="group relative flex aspect-[3/4] flex-col overflow-hidden rounded-[26px] bg-blush p-5 shadow-[0_30px_60px_-36px_rgba(73,39,78,0.5)] transition-all duration-700 [transition-timing-function:var(--ease-soft)] hover:-translate-y-2 hover:shadow-[0_44px_70px_-36px_rgba(73,39,78,0.6)]"
                  >
                    <div className="flex justify-end">
                      <span className="grid size-9 place-items-center rounded-full bg-white/80 text-plum shadow-sm transition-transform duration-500 group-hover:scale-110">
                        <ShoppingBag className="size-4" />
                      </span>
                    </div>

                    <div className="relative my-1 flex-1">
                      <Image
                        key={product.id}
                        src={product.src}
                        alt={product.alt}
                        fill
                        sizes="(min-width: 640px) 300px, 90vw"
                        className="animate-[fadeIn_0.7s_var(--ease-soft)] object-contain drop-shadow-[0_22px_24px_rgba(73,39,78,0.22)] transition-transform duration-700 [transition-timing-function:var(--ease-soft)] group-hover:scale-105"
                      />
                    </div>

                    <div className="flex items-end justify-between gap-3">
                      <p className="max-w-[150px] text-[0.62rem] uppercase leading-relaxed tracking-[0.12em] text-plum/70">
                        {CAPTION}
                      </p>
                      <button
                        type="button"
                        aria-label="View product"
                        className="grid size-9 shrink-0 place-items-center rounded-full bg-plum text-cream transition-all duration-500 [transition-timing-function:var(--ease-soft)] hover:scale-110 hover:bg-plum-700"
                      >
                        <ArrowRight className="size-3.5" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
