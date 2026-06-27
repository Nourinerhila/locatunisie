import InscriptionForm from "../components/InscriptionForm";
import Link from "next/link";

export const metadata = {
  title: "Créer un compte – LocaTunisie",
  description: "Inscrivez-vous sur LocaTunisie pour accéder à nos villas exclusives et gérer vos réservations en toute simplicité.",
};

export default function InscriptionPage() {
  return (
    <main className="min-h-screen bg-[#FDFBF7] text-dark py-16 md:py-24 px-6 relative flex items-center">
      
      {/* Fond d'ambiance organique discret */}
      <div className="absolute bottom-0 left-0 w-[35vw] h-[35vw] bg-teal-50/30 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* COLONNE GAUCHE : Texte éditorial d'accueil */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-menu font-bold uppercase tracking-[0.3em] text-primary">
              Rejoignez l'expérience
            </span>
            
            <h1 className="text-5xl md:text-6xl font-title font-light tracking-tight text-dark leading-[1.1]">
              Votre havre de <br />
              <span className="font-bold italic text-secondary">paix attend.</span>
            </h1>
            
            <p className="text-gray-500 font-body text-sm md:text-base leading-relaxed max-w-sm font-light">
              Créez votre compte en quelques instants pour sauvegarder vos propriétés favorites, échanger avec nos hôtes et planifier vos escapades en Tunisie.
            </p>

            <div className="pt-4 text-xs font-body text-gray-400">
              Vous avez déjà un compte ?{" "}
              <Link href="/connexion" className="text-dark font-semibold hover:text-secondary underline underline-offset-4 transition-colors">
                Connectez-vous ici
              </Link>
            </div>
          </div>

          {/* COLONNE DROITE : L'écrin du formulaire */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-[0_30px_100px_rgba(0,0,0,0.015)] border border-gray-100/70">
              
              {/* En-tête du formulaire */}
              <div className="mb-8">
                <h2 className="text-xl font-title font-bold text-dark mb-1">
                  Inscription gratuite
                </h2>
                <p className="text-xs text-gray-400 font-light">
                  Veuillez renseigner vos informations pour configurer votre profil.
                </p>
              </div>

              {/* Formulaire injecté */}
              <InscriptionForm />

            </div>
          </div>

        </div>
      </div>
    </main>
  );
}