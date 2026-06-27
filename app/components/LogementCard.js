import Image from "next/image";
import Link from "next/link";
import { FaMapMarkerAlt } from "react-icons/fa";

export default function LogementCard({ logement }) {
  return (
    <Link href={`/logements/${logement.id}`} className="group block">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
        
        {/* Conteneur de l'image avec effet zoom */}
        <div className="relative h-56 w-full overflow-hidden bg-gray-100">
          <Image
            src={logement.image}
            alt={logement.nom}
            fill // Remplissage moderne et responsive adapté à Next.js
            sizes="(max-w-7xl) 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Badge Catégorie flottant */}
          <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-secondary text-xs font-menu font-bold px-3 py-1.5 rounded-lg shadow-sm uppercase tracking-wider">
            {logement.categorie}
          </span>
        </div>

        {/* Contenu textuel */}
        <div className="p-5 space-y-3">
          
          {/* Titre principal */}
          <h3 className="font-title font-bold text-xl text-dark group-hover:text-secondary transition-colors line-clamp-1">
            {logement.nom}
          </h3>

          {/* Localisation factice ou réelle si présente dans vos données */}
          <div className="flex items-center gap-1.5 text-gray-400 text-sm">
            <FaMapMarkerAlt className="text-gray-400 shrink-0" />
            <span className="truncate">{logement.localisation || "Tunisie"}</span>
          </div>

          <div className="h-[1px] bg-gray-100 my-2"></div>

          {/* Prix de la nuitée */}
          <div className="flex justify-between items-baseline pt-1">
            <span className="text-xs text-gray-400 font-light">À partir de</span>
            <p className="font-title font-bold text-xl text-dark">
              <span className="text-secondary">{logement.prix} DT</span>
              <span className="text-xs text-gray-500 font-normal font-body"> / nuit</span>
            </p>
          </div>

        </div>
      </div>
    </Link>
  );
}