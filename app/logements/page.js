import LogementList from "../components/LogementList";

export const metadata = {
  title: "Nos Logements disponibles – LocaTunisie",
  description: "Découvrez notre sélection exclusive de villas, maisons traditionnelles et appartements modernes à louer en Tunisie.",
};

export default function LogementsPage() {
  return (
    <main className="container mx-auto px-6 py-12 max-w-7xl">
      
      {/* En-tête de la page épuré */}
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
        <h1 className="text-3xl md:text-5xl font-title font-bold text-dark tracking-tight">
          Explorez nos <span className="text-secondary">Hébergements</span>
        </h1>
        <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
        <p className="text-gray-500 font-body text-sm md:text-base">
          Trouvez la perle rare pour vos vacances ou vos déplacements professionnels parmi les plus beaux biens immobiliers de Tunisie.
        </p>
      </div>

      {/* Affichage de la grille */}
      <LogementList />

    </main>
  );
}