import Footer from "./components/footer";
import Header from "./components/header";
import NavBar from "./components/navbar";
import "./globals.css";
import { Montserrat, Open_Sans } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: 'swap',
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: 'swap',
});

export const metadata = {
  title: "LocaTunisie – Location de vacances & immobilier en Tunisie",
  description: "Découvrez et louez facilement des maisons, villas de luxe et appartements en Tunisie. Trouvez le logement idéal pour vos séjours.",
  // ... vos autres métadonnées restent parfaites
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${montserrat.variable} ${openSans.variable} font-body bg-background text-foreground antialiased min-h-screen flex flex-col`}>
        <Header />
        <NavBar />

        {/* Retrait du container global ici pour permettre des sections full-width (comme la bannière) */}
        <main className="flex-grow">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}