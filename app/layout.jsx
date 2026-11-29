import { Poppins } from "next/font/google";
import "./globals.css";

// Self-hosted & optimized by Next.js — no render-blocking request, no layout shift.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  title: "Sujata Khedekar — Full Stack Developer",
  description:
    "Sujata Khedekar — Full Stack Developer from India. Specializing in Next.js, Laravel, Shopify & WordPress. 40+ live projects across 7+ industries.",
  openGraph: {
    title: "Sujata Khedekar — Full Stack Developer",
    description: "40+ live projects. Next.js, Laravel, Shopify & WordPress.",
    type: "website",
  },
};

export const viewport = {
    themeColor: "#F7F4ED",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="bg-background text-sky font-sans antialiased selection:bg-orange/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
