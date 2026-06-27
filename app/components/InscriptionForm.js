"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Link from "next/link";

const schema = yup.object({
  nom: yup
    .string()
    .required("Nom obligatoire")
    .min(5, "Minimum 5 caractères"),

  email: yup
    .string()
    .email("Email invalide")
    .required("Email obligatoire"),

  telephone: yup
    .string()
    .required("Téléphone obligatoire")
    .matches(/^[0-9]{8}$/, "Le téléphone doit contenir 8 chiffres"),

  password: yup
    .string()
    .required("Mot de passe obligatoire")
    .min(6, "Minimum 6 caractères"),

  confirmPassword: yup
    .string()
    .required("Confirmation obligatoire")
    .oneOf([yup.ref("password")], "Les mots de passe ne correspondent pas"),

  conditions: yup
    .boolean()
    .oneOf([true], "Vous devez accepter les conditions"),
});

export default function InscriptionForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    alert("Bienvenue chez LocaTunisie ! 🎉");
    console.log(data);
  };

  const inputStyle = (error) => `
    w-full bg-[#FDFBF7]/60 border ${error ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : 'border-gray-200/80 focus:border-secondary focus:ring-teal-50'} 
    p-3.5 rounded-2xl focus:outline-none focus:ring-4 transition-all text-dark font-body text-sm placeholder-gray-400
  `;

  const labelStyle = "text-[10px] font-menu font-bold uppercase tracking-widest text-gray-400 block mb-1.5 pl-1";

  return (
    <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
      
      {/* Grille Nom / Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-0.5">
          <label className={labelStyle}>Nom complet</label>
          <input placeholder="Ex: Elyes Ben Youssef" {...register("nom")} className={inputStyle(errors.nom)} />
          {errors.nom && <p className="text-red-500 text-xs font-medium pl-1 mt-1">{errors.nom.message}</p>}
        </div>

        <div className="space-y-0.5">
          <label className={labelStyle}>Adresse Email</label>
          <input type="email" placeholder="Ex: elyes@exemple.tn" {...register("email")} className={inputStyle(errors.email)} />
          {errors.email && <p className="text-red-500 text-xs font-medium pl-1 mt-1">{errors.email.message}</p>}
        </div>
      </div>

      {/* Téléphone (Prend toute la largeur ou s'aligne proprement) */}
      <div className="space-y-0.5">
        <label className={labelStyle}>Numéro de Téléphone (8 chiffres)</label>
        <input type="text" placeholder="Ex: 98123456" {...register("telephone")} className={inputStyle(errors.telephone)} />
        {errors.telephone && <p className="text-red-500 text-xs font-medium pl-1 mt-1">{errors.telephone.message}</p>}
      </div>

      {/* Grille Mots de passe */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-0.5">
          <label className={labelStyle}>Mot de passe</label>
          <input type="password" placeholder="••••••••" {...register("password")} className={inputStyle(errors.password)} />
          {errors.password && <p className="text-red-500 text-xs font-medium pl-1 mt-1">{errors.password.message}</p>}
        </div>

        <div className="space-y-0.5">
          <label className={labelStyle}>Confirmer le mot de passe</label>
          <input type="password" placeholder="••••••••" {...register("confirmPassword")} className={inputStyle(errors.confirmPassword)} />
          {errors.confirmPassword && <p className="text-red-500 text-xs font-medium pl-1 mt-1">{errors.confirmPassword.message}</p>}
        </div>
      </div>

      {/* Case à cocher personnalisée et minimaliste */}
      <div className="pt-2">
        <div className="flex items-start gap-3 cursor-pointer group">
          <input 
            type="checkbox" 
            id="conditions"
            {...register("conditions")} 
            className="w-4 h-4 rounded border-gray-300 text-secondary focus:ring-secondary/20 accent-secondary cursor-pointer mt-0.5"
          />
          <label htmlFor="conditions" className="text-xs text-gray-500 font-body select-none cursor-pointer leading-tight">
            J'accepte les <Link href="/conditions" className="text-secondary font-medium hover:underline">conditions générales d'utilisation</Link> et la politique de confidentialité.
          </label>
        </div>
        {errors.conditions && <p className="text-red-500 text-xs font-medium pl-1 mt-1">{errors.conditions.message}</p>}
      </div>

      {/* Bouton Premium d'appel à l'action */}
      <div className="pt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-secondary text-white font-menu font-bold py-4 px-6 rounded-2xl shadow-xl shadow-teal-900/10 hover:bg-teal-700 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 uppercase tracking-widest text-xs cursor-pointer disabled:opacity-50"
        >
          {isSubmitting ? "Création du compte..." : "Créer mon espace privé"}
        </button>
      </div>

    </form>
  );
}