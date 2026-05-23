/**
 * Central place for site-wide metadata and configuration.
 * Import from here instead of hard-coding strings across the app.
 */
export const siteConfig = {
  name: "Nayma",
  description:
    "Where nature meets elegance: fragrance and skincare redefined. Nayma is a Canadian lifestyle brand that harmonizes the calming essence of sweet fragrances with the nurturing qualities of skincare.",
  url: "https://nayma.example.com",
  ogImage: "/images/hero.png",
  links: {
    instagram: "https://instagram.com",
    x: "https://x.com",
    tiktok: "https://tiktok.com",
  },
  email: "nayma@gmail.com",
  /** Primary navigation used by the floating header. */
  nav: [
    { title: "Home", href: "#home" },
    { title: "Review", href: "#reviews" },
    { title: "Journal", href: "#journal" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
