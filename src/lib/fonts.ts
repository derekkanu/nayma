import { Cormorant_Garamond, Jost } from "next/font/google";

/** Elegant high-contrast serif used for all display headings + the wordmark. */
export const fontDisplay = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Clean geometric sans used for body copy, navigation, and UI labels. */
export const fontSans = Jost({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});
