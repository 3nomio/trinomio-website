import localFont from "next/font/local";

const brandSans = localFont({
  src: [
    { path: "./ibm-plex-sans-latin-400-normal.woff2", weight: "400" },
    { path: "./ibm-plex-sans-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-brand-sans",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

const brandDisplay = localFont({
  src: "./montserrat-latin-700-normal.woff2",
  weight: "700",
  variable: "--font-brand-display",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

// Class that defines --font-brand-sans and --font-brand-display for its subtree.
export const brandFonts = `${brandSans.variable} ${brandDisplay.variable}`;
