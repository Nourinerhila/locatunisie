import ContactForm from "../components/ContactForm";
import { FaArrowRight, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export const metadata = {
  title: "Discutons de votre projet – LocaTunisie",
  description: "Entrez en contact avec notre conciergerie privée pour planifier vos vacances de rêve en Tunisie.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#FDFBF7] text-dark py-16 md:py-24 px-6 relative">
      
      {/* Élément graphique discret : Un grand cercle texturé très clair pour casser la monotonie */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-amber-50/40 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        
        {/* Grille Principale Asymétrique */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* SECTION GAUCHE : Texte & Typographie Forte (5 colonnes sur 12) */}
          <div className="lg:col-span-5 space-y-12">
            
            {/* Grand Titre Style Éditorial / Magazine */}
            <div className="space-y-6">
              <span className="text-xs font-menu font-bold uppercase tracking-[0.3em] text-secondary">
                Conciergerie Privée
              </span>
              <h1 className="text-5xl md:text-7xl font-title font-light tracking-tight text-dark leading-[1.1]">
                Un projet de <br />
                <span className="font-bold italic text-secondary">séjour ?</span>
              </h1>
              <p className="text-gray-500 font-body text-base md:text-lg leading-relaxed max-w-md font-light">
                Que ce soit pour une villa d'exception à Hammamet ou un appartement de prestige à La Marsa, notre équipe dessine votre expérience sur-mesure.
              </p>
            </div>

            {/* Informations de contact façon "Galerie d'art" */}
            <div className="space-y-8 pt-6 border-t border-gray-200/60 max-w-sm">
              
              <div className="group cursor-pointer">
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1">Nos bureaux</span>
                <span className="text-dark font-medium group-hover:text-secondary transition-colors text-sm block">
                  Avenue Habib Bourguiba, Tunis, Tunisie
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="group cursor-pointer">
                  <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1">Téléphone</span>
                  <span className="text-dark font-medium group-hover:text-secondary transition-colors text-sm block">
                    +216 71 123 456
                  </span>
                </div>
                
                <div className="group cursor-pointer">
                  <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1">Email</span>
                  <span className="text-dark font-medium group-hover:text-secondary transition-colors text-sm block">
                    hello@locatunisie.tn
                  </span>
                </div>
              </div>

            </div>

            {/* Petite phrase d'ambiance en bas de colonne */}
            <div className="hidden lg:flex items-center gap-3 text-xs text-gray-400 font-menu font-medium tracking-wider uppercase">
              <span>Disponibilité 7j/7</span>
              <FaArrowRight className="text-primary animate-pulse" />
              <span>Réponse sous 2h</span>
            </div>

          </div>

          {/* SECTION DROITE : Le Formulaire Flottant (7 colonnes sur 12) */}
          <div className="lg:col-span-7 w-full">
            
            {/* On encapsule le formulaire dans un écrin minimaliste haut de gamme */}
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-[0_30px_100px_rgba(0,0,0,0.02)] border border-gray-100 relative overflow-hidden">
              
              {/* En-tête interne au formulaire */}
              <div className="mb-8">
                <h2 className="text-xl font-title font-bold text-dark mb-1">
                  Faites votre demande
                </h2>
                <p className="text-xs text-gray-400 font-light">
                  Remplissez ce formulaire, un conseiller dédié prendra contact avec vous.
                </p>
              </div>

              <ContactForm />
              
            </div>

          </div>

        </div>

      </div>
    </main>
  );
}