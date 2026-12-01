import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Aliya Art — Mehendi Artist in Goa",
    template: "%s — Aliya Art",
  },
  description:
    "Aliya Art creates bespoke mehendi designs for brides and celebrations across Goa. Traditional artistry with a modern touch.",
  icons: { icon: "/assets/logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <ScrollReveal />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
