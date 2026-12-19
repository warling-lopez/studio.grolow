import type { Metadata } from "next";
import { Open_Sans, Saira, Bebas_Neue } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const body = Open_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

const heading = Saira({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-heading",
  display: "swap",
});

const heroH1 = Bebas_Neue({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  variable: "--font-hero-h1",
  display: "swap",
});

const brandFace = localFont({
  src: "./fonts/sergio-trendy-latin.woff2",
  variable: "--font-brand-face",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://studio.grolow.com"),
  title: "Grolow Studio — Software, SaaS, herramientas, apps y videojuegos",
  description:
    "El brazo de ingeniería de Grolow dedicado a crear software real: plataformas SaaS, herramientas a medida, aplicaciones web y móviles, y videojuegos.",
  openGraph: {
    title: "Grolow Studio — Software, SaaS, herramientas, apps y videojuegos",
    description:
      "Diseñamos y construimos SaaS, herramientas internas, aplicaciones y videojuegos listos para escalar.",
    url: "https://studio.grolow.com",
    siteName: "Grolow Studio",
    locale: "es_DO",
    type: "website",
  },
  alternates: {
    canonical: "https://studio.grolow.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${body.variable} ${heading.variable} ${heroH1.variable} ${brandFace.variable}`}
    >
      <body className="antialiased selection:bg-[#06e0da] selection:text-black">
        {children}
      </body>
    </html>
  );
}
