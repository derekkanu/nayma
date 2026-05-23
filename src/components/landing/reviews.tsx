"use client";

import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { Reveal } from "./reveal";

const REVIEWS = [
  {
    name: "Noor zargaryan",
    avatar: "/images/avatar.jpg",
    quote:
      "I didn't expect nayma to feel this different. From the moment I opened the packaging, everything felt intentional, soft textures, subtle tones, nothing overwhelming.",
  },
  {
    name: "Lina Mercier",
    avatar: "/images/avatar.jpg",
    quote:
      "The fragrance lingers in the gentlest way. It never shouts. My mornings feel slower, calmer, and somehow more mine since I started this little ritual.",
  },
  {
    name: "Yara Haddad",
    avatar: "/images/avatar.jpg",
    quote:
      "Skincare that actually feels like care. The textures melt in, the scent is quiet elegance, and my skin has never looked more rested. Nayma simply gets it.",
  },
];

export function Reviews() {
  const [index, setIndex] = useState(0);
  const len = REVIEWS.length;
  const move = (dir: number) => setIndex((i) => (i + dir + len) % len);
  const review = REVIEWS[index];

  return (
    <section id="reviews" className="relative px-6 py-28">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="display-title text-3xl sm:text-[2.4rem]">Reviews</h2>

        <div key={index} className="animate-[fadeIn_0.6s_var(--ease-soft)]">
          <div className="mt-12 flex flex-col items-center gap-2">
            <Image
              src={review.avatar}
              alt={review.name}
              width={44}
              height={44}
              className="size-11 rounded-full object-cover ring-2 ring-white"
            />
            <p className="text-sm text-ink">{review.name}</p>
            <div className="flex gap-0.5 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-3 fill-current" />
              ))}
            </div>
          </div>

          <blockquote className="mx-auto mt-8 max-w-2xl text-balance text-xl leading-relaxed text-ink/85 sm:text-2xl">
            {review.quote}
          </blockquote>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous review"
            className="grid size-10 place-items-center rounded-full bg-white text-plum shadow-[0_12px_30px_-16px_rgba(73,39,78,0.6)] transition-all duration-500 [transition-timing-function:var(--ease-soft)] hover:-translate-x-0.5 active:scale-90"
          >
            <ArrowLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Next review"
            className="grid size-10 place-items-center rounded-full bg-plum text-cream shadow-[0_14px_30px_-14px_rgba(73,39,78,0.8)] transition-all duration-500 [transition-timing-function:var(--ease-soft)] hover:translate-x-0.5 hover:bg-plum-700 active:scale-90"
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      </Reveal>
    </section>
  );
}
