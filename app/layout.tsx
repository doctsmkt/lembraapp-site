import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LembraApp — Reduza faltas com lembretes via WhatsApp",
  description:
    "Automatize lembretes de consultas por WhatsApp e reduza faltas em até 70%. Conecte sua agenda, envie confirmações automáticas e acompanhe tudo em tempo real.",
  keywords: [
    "lembretes consultas",
    "WhatsApp médico",
    "reduzir faltas",
    "confirmação consulta",
    "gestão clínica",
  ],
  metadataBase: new URL("https://lembraapp.com.br"),
  openGraph: {
    title: "LembraApp — Reduza faltas com lembretes via WhatsApp",
    description:
      "Automatize lembretes de consultas por WhatsApp e reduza faltas em até 70%.",
    url: "https://lembraapp.com.br",
    siteName: "LembraApp",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col font-sans antialiased bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
