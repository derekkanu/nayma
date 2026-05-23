import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import { Wordmark } from "@/components/landing/brand";
import { Favorites } from "@/components/landing/favorites";
import { LandingNav } from "@/components/landing/landing-nav";
import { Reveal } from "@/components/landing/reveal";
import { Reviews } from "@/components/landing/reviews";
import { Scallop } from "@/components/landing/scallop";
import { Scents } from "@/components/landing/scents";
import { siteConfig } from "@/config/site";

const JOURNAL_POSTS = [
  {
    title: "A Ritual For Quiet Mornings",
    date: "8 sep 2025",
    src: "/images/journal-mornings.jpg",
    alt: "Close-up of glowing skin with eyes closed",
  },
  {
    title: "A Different Approach To Self-Care",
    date: "8 sep 2025",
    src: "/images/journal-selfcare.jpg",
    alt: "Serum dropper bottle resting on soft pink",
  },
];

const FOOTER_COLUMNS = [
  { title: "Explore", links: ["Shop", "Journal", "Sign Up/Login"] },
  { title: "Follow Us", links: ["Instagram", "X", "Tiktok"] },
  { title: "Contact Us", links: [siteConfig.email] },
];

export default function Home() {
  return (
    <>
      <LandingNav />

      <main id="home">
        {/* ───────────────────────── Hero ───────────────────────── */}
        <section className="relative px-6 pt-36 text-center sm:pt-44">
          <Reveal>
            <h1 className="display-title mx-auto text-[clamp(2.4rem,6.5vw,5rem)] tracking-[0.08em]">
              Nurture All Your
              <br />
              Moments Away
            </h1>
          </Reveal>

          <div className="relative mx-auto mt-2 flex h-[clamp(440px,54vw,680px)] w-full max-w-6xl items-end justify-center">
            <div className="pointer-events-none absolute left-1/2 top-[54%] w-[152%] max-w-[1560px] -translate-x-1/2 -translate-y-1/2">
              <Image
                src="/images/wave.png"
                alt=""
                width={1264}
                height={328}
                className="w-full animate-float-slow"
                priority
              />
            </div>
            <div className="relative z-10 h-full w-[clamp(320px,40vw,520px)]">
              <Image
                src="/images/hero.png"
                alt="Model applying Nayma cream, eyes closed and smiling"
                fill
                sizes="(min-width: 1024px) 520px, 90vw"
                className="object-contain object-bottom"
                priority
              />
            </div>
          </div>
        </section>

        {/* ────────── Intro + Scents + Favorites (pastel aurora) ────────── */}
        <div className="relative overflow-hidden bg-gradient-to-b from-cream via-[#f1e7f3] to-[#f7e7ee]">
          {/* Soft drifting colour fields */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-[-12%] top-[14%] size-[42rem] rounded-full bg-[radial-gradient(circle,var(--sky),transparent_70%)] opacity-40 blur-3xl animate-float-slow" />
            <div className="absolute left-[28%] top-[6%] size-[40rem] rounded-full bg-[radial-gradient(circle,var(--lilac),transparent_70%)] opacity-45 blur-3xl animate-float" />
            <div className="absolute right-[-10%] top-[10%] size-[44rem] rounded-full bg-[radial-gradient(circle,var(--blush),transparent_70%)] opacity-50 blur-3xl animate-float-slow" />
            <div className="absolute left-[18%] top-[40%] size-[36rem] rounded-full bg-[radial-gradient(circle,var(--mint),transparent_70%)] opacity-30 blur-3xl animate-float" />
            <div className="absolute right-[12%] top-[52%] size-[40rem] rounded-full bg-[radial-gradient(circle,var(--periwinkle),transparent_70%)] opacity-40 blur-3xl animate-float-slow" />
            <div className="absolute left-[8%] bottom-[6%] size-[40rem] rounded-full bg-[radial-gradient(circle,var(--sky),transparent_70%)] opacity-35 blur-3xl animate-float" />
          </div>

          <div className="relative z-10">
            {/* Intro */}
            <section className="px-6 pt-24 text-center">
              <Reveal>
                <h2 className="display-title mx-auto max-w-4xl text-[clamp(1.7rem,3.8vw,3rem)]">
                  Where Nature Meets Elegance: Fragrance And Skincare Redefined
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mx-auto mt-6 max-w-xl text-balance leading-relaxed text-muted">
                  <strong className="font-medium text-ink">Nayma</strong> is a Canadian
                  lifestyle brand that harmonizes the calming essence of sweet fragrances
                  with the nurturing qualities of skincare.
                </p>
              </Reveal>
              <Reveal delay={200} className="relative mx-auto mt-8 w-full max-w-[640px]">
                <Image
                  src="/images/intro-portrait.png"
                  alt="Portraits framed within an organic petal silhouette"
                  width={840}
                  height={675}
                  sizes="(min-width: 768px) 640px, 90vw"
                  className="mx-auto h-auto w-full"
                />
              </Reveal>
            </section>

            <Scents />
            <Favorites />
          </div>
        </div>

        {/* ───────────────────────── Reviews ───────────────────────── */}
        <Reviews />

        {/* ───────────────────────── Journal ───────────────────────── */}
        <section
          id="journal"
          className="relative overflow-hidden rounded-t-[clamp(32px,5vw,56px)] bg-gradient-to-b from-plum via-plum to-plum-700 px-6 pt-20 pb-28 text-cream"
        >
          <Scallop className="pointer-events-none absolute -right-16 -top-24 w-[34rem] rotate-[20deg] text-white/10" />

          <div className="relative mx-auto max-w-3xl text-center">
            <Reveal>
              <h2 className="display-title text-[clamp(2rem,4vw,3rem)] text-cream">Journal</h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mx-auto mt-5 max-w-md text-balance leading-relaxed text-cream/70">
                Our simple philosophy in all that we do We are passionate about self care,
                fragrance and skin care we are nayma
              </p>
            </Reveal>
          </div>

          <Reveal delay={160} className="relative mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-2">
            {JOURNAL_POSTS.map((post) => (
              <article
                key={post.title}
                className="group overflow-hidden rounded-[24px] bg-cream text-ink shadow-[0_40px_70px_-40px_rgba(0,0,0,0.6)] transition-transform duration-700 [transition-timing-function:var(--ease-soft)] hover:-translate-y-1.5"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.src}
                    alt={post.alt}
                    fill
                    sizes="(min-width: 640px) 420px, 90vw"
                    className="object-cover transition-transform duration-[1.1s] [transition-timing-function:var(--ease-soft)] group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xs uppercase tracking-[0.16em] text-plum">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-xs text-muted">{post.date}</p>
                </div>
              </article>
            ))}
          </Reveal>

          <Reveal delay={220} className="mt-12 flex justify-center">
            <button
              type="button"
              aria-label="Read the journal"
              className="group grid size-14 place-items-center rounded-full bg-plum-700 text-cream ring-1 ring-white/15 transition-all duration-500 [transition-timing-function:var(--ease-soft)] hover:scale-105 hover:bg-plum-500 active:scale-95"
            >
              <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </Reveal>
        </section>
      </main>

      {/* ───────────────────────── Footer ───────────────────────── */}
      <footer className="relative overflow-hidden bg-cream px-6 pb-12 pt-24">
        <Scallop className="pointer-events-none absolute -bottom-24 -right-16 w-[40rem] -rotate-[28deg] text-blush/40" />

        <div className="relative mx-auto max-w-6xl">
          <div className="grid max-w-3xl gap-12 sm:grid-cols-3">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs uppercase tracking-[0.18em] text-plum">{col.title}</h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-muted transition-colors duration-300 hover:text-plum"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-20">
            <Wordmark className="text-4xl text-plum" markClassName="text-plum" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              Where Nature Meets Elegance: Fragrance And Skincare Redefined
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
            <span>2025 Nayma, All Right Reserved</span>
            <a href="#" className="transition-colors duration-300 hover:text-plum">
              Privacy Policy
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
