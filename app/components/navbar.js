import Link from "next/link";
import { FaBuilding } from "react-icons/fa";

export default function NavBar() {
  return (
    <nav className="bg-white text-dark sticky top-0 z-50 shadow-sm px-6 py-4 border-b border-gray-100">
      <div className="container mx-auto flex justify-between items-center">

        {/* Logo - Utilisation de la police Title (Montserrat) en gras */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-secondary text-white p-2 rounded-xl group-hover:bg-teal-700 transition-colors">
            <FaBuilding size={20} />
          </div>
          <span className="font-title font-bold text-2xl tracking-tight text-dark">
            Loca<span className="text-secondary">Tunisie</span>
          </span>
        </Link>

        {/* Liens de Navigation */}
        <div className="hidden md:flex gap-8 font-menu text-sm font-medium text-gray-600">
          <Link href="/" className="hover:text-secondary transition-colors py-1">
            Accueil
          </Link>
          <Link href="/logements" className="hover:text-secondary transition-colors py-1">
            Logements
          </Link>
          <Link href="/inscription" className="hover:text-secondary transition-colors py-1">
            Inscription
          </Link>
          <Link href="/contact" className="hover:text-secondary transition-colors py-1">
            Contact
          </Link>
        </div>

        {/* Actions / Connexion */}
        <div className="flex items-center gap-3">
          <Link 
            href="/connexion"
            className="bg-primary text-dark font-menu font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-amber-500 shadow-md shadow-amber-500/10 transition-all"
          >
            Connexion
          </Link>
        </div>

      </div>
    </nav>
  );
}