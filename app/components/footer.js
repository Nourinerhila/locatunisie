import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaBuilding,
} from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-gray-400 font-body pt-14 pb-8 mt-20 border-t border-gray-800">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-gray-800">

        {/* Colonne 1 : À propos */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <FaBuilding className="text-secondary text-2xl" />
            <span className="font-title font-bold text-xl text-white">
              Loca<span className="text-secondary">Tunisie</span>
            </span>
          </div>

          <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
            La plateforme de référence pour la location de maisons, villas de
            standing et appartements partout en Tunisie.
          </p>
        </div>

        {/* Colonne 2 : Navigation */}
        <div className="space-y-3">
          <h4 className="text-white font-menu font-semibold text-sm tracking-wider uppercase">
            Navigation
          </h4>

          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="/logements"
                className="hover:text-primary transition-colors"
              >
                Explorer les biens
              </Link>
            </li>

            <li>
              <Link
                href="/contact"
                className="hover:text-primary transition-colors"
              >
                Support & Contact
              </Link>
            </li>

            <li>
              <Link
                href="/mentions-legales"
                className="hover:text-primary transition-colors"
              >
                Mentions légales
              </Link>
            </li>
          </ul>
        </div>

        {/* Colonne 3 : Réseaux sociaux */}
        <div className="space-y-4">
          <h4 className="text-white font-menu font-semibold text-sm tracking-wider uppercase">
            Suivez-nous
          </h4>

          <div className="flex gap-3">
            <a
              href="#"
              className="w-10 h-10 bg-gray-800 hover:bg-primary hover:text-dark text-white rounded-xl flex justify-center items-center transition-all"
            >
              <FaFacebookF size={18} />
            </a>

            <a
              href="#"
              className="w-10 h-10 bg-gray-800 hover:bg-primary hover:text-dark text-white rounded-xl flex justify-center items-center transition-all"
            >
              <FaInstagram size={18} />
            </a>

            <a
              href="#"
              className="w-10 h-10 bg-gray-800 hover:bg-primary hover:text-dark text-white rounded-xl flex justify-center items-center transition-all"
            >
              <FaTwitter size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="container mx-auto px-6 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 gap-4">
        <p>LocaTunisie © {currentYear}. Tous droits réservés.</p>
        <p className="font-light">
          Façonné pour le confort de vos vacances.
        </p>
      </div>
    </footer>
  );
}