import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";
import { ThemeProvider } from "@/context/ThemeContext";
import CustomCursor from "@/components/CustomCursor";
import ScrollReveal from "@/components/ScrollReveal";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lumeskin.com"),
  title: {
    default: "LUMÉ SKIN — Premium Clean Beauty",
    template: "%s | LUMÉ SKIN",
  },
  description:
    "Science-backed, cruelty-free skincare. Formulated with clinically proven ingredients for real, visible results. Shop LUMÉ SKIN — skin science, simplified.",
  keywords: ["skincare", "clean beauty", "vitamin c serum", "retinol", "hyaluronic acid", "cruelty free"],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "LUMÉ SKIN",
    title: "LUMÉ SKIN — Premium Clean Beauty",
    description: "Skin science, simplified. Clinically proven ingredients for real, visible results.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "LUMÉ SKIN" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "LUMÉ SKIN — Premium Clean Beauty",
    description: "Skin science, simplified.",
  },
  robots: { index: true, follow: true },
};

// Inline script runs before paint — prevents FOUC (flash of unstyled content)
const themeScript = `
  (function() {
    try {
      var s = localStorage.getItem('lume-theme');
      if (!s) s = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', s);
    } catch(e) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  })();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${montserrat.variable}`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <head>
        {/* No-FOUC theme script — runs synchronously before DOM paint */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased" style={{ cursor: "none" }}>
        <ThemeProvider>
          <CartProvider>
            <CustomCursor />
            <ScrollReveal />
            <Header />
            <main>{children}</main>
            <Footer />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
