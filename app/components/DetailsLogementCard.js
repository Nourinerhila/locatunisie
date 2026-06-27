"use client";

import Image from "next/image";
import { FaMapMarkerAlt, FaBed, FaBath, FaCheckCircle, FaCalendarAlt } from "react-icons/fa";

export default function DetailsLogementCard({ logement }) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      
      {/* 1. En-tête du Logement */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="bg-secondary/10 text-secondary text-xs font-menu font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider">
            {logement.categorie}
          </span>
          <div className="flex items-center gap-1 text-gray-400 text-sm">
            <FaMapMarkerAlt />
            <span>{logement.localisation || "Tunisie"}</span>
          </div>
        </div>
        
        <h1 className="text-3xl md:text-5xl font-title font-bold text-dark tracking-tight">
          {logement.nom}
        </h1>
      </div>

      {/* 2. Vitrine Image Premium */}
      <div className="relative w-full h-[50vh] md:h-[60vh] rounded-2xl overflow-hidden shadow-md bg-gray-100">
        <Image
          src={logement.image}
          alt={logement.nom}
          fill
          priority
          sizes="(max-w-6xl) 100vw"
          className="object-cover"
        />
      </div>

      {/* 3. Structure en 2 Colonnes (Détails vs Sidebar de réservation) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Colonne Gauche : Infos & Description */}
        <div className="lg:col-span-2 space-y-6 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div>
            <h2 className="text-xl font-title font-bold text-dark mb-4">À propos de ce logement</h2>
            <p className="text-gray-600 leading-relaxed font-body">
              {logement.description || "Aucune description fournie pour le moment. Ce logement d'exception saura vous charmer par son emplacement idéal et son confort moderne."}
            </p>
          </div>

          <hr className="border-gray-100" />

          {/* Caractéristiques fictives pour enrichir le visuel pro */}
          <div>
            <h3 className="text-sm font-menu font-bold text-dark uppercase tracking-wider mb-4">Équipements inclus</h3>
            <div className="grid grid-cols-2 gap-3 text-sm text-gray-600">
              <span className="flex items-center gap-2"><FaCheckCircle className="text-secondary" /> Climatisation</span>
              <span className="flex items-center gap-2"><FaCheckCircle className="text-secondary" /> Wi-Fi Haut Débit</span>
              <span className="flex items-center gap-2"><FaCheckCircle className="text-secondary" /> Piscine Privée</span>
              <span className="flex items-center gap-2"><FaCheckCircle className="text-secondary" /> Parking gratuit</span>
            </div>
          </div>
        </div>

        {/* Colonne Droite : Le Widget de Réservation (Sticky) */}
        <div className="lg:sticky lg:top-24 bg-white p-6 rounded-2xl border border-gray-100 shadow-xl space-y-6">
          <div className="flex justify-between items-baseline">
            <span className="text-gray-400 text-sm font-medium">Tarif</span>
            <p className="font-title font-bold text-2xl text-dark">
              {logement.prix} <span className="text-base font-body font-semibold text-secondary">DT</span> <span className="text-xs text-gray-400 font-normal">/ nuit</span>
            </p>
          </div>

          <div className="space-y-3">
            <div className="border border-gray-200 rounded-xl p-3 flex items-center gap-3 bg-gray-50">
              <FaCalendarAlt className="text-gray-400" />
              <div className="text-left">
                <span className="block text-[10px] uppercase font-bold text-gray-400">Disponibilité</span>
                <span className="text-sm font-medium text-dark">Dates flexibles</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => alert("Réservation confirmée avec succès ! 🎉")}
            className="w-full bg-primary text-dark font-menu font-bold py-4 rounded-xl shadow-lg shadow-amber-500/10 hover:bg-amber-500 hover:-translate-y-0.5 transition-all duration-300"
          >
            Réserver maintenant
          </button>

          <p className="text-center text-xs text-gray-400 font-light">
            Aucun montant ne vous sera débité immédiatement.
          </p>
        </div>

      </div>
    </div>
  );
}