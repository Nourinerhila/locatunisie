"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { FaPaperPlane } from "react-icons/fa";

const schema = yup.object({
  nom: yup
    .string()
    .required("Le nom est obligatoire")
    .min(4, "Minimum 4 caractères"),

  email: yup
    .string()
    .email("Email invalide")
    .required("L'email est obligatoire"),

  telephone: yup
    .string()
    .required("Le téléphone est obligatoire"),

  message: yup
    .string()
    .required("Le message est obligatoire")
    .max(500, "Maximum 500 caractères"), // Augmenté pour laisser les clients s'exprimer
});

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    // Simulation d'envoi
    alert("Message envoyé avec succès !");
    console.log(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm space-y-5"
    >
      <div className="space-y-1.5">
        <label className="text-xs font-menu font-bold uppercase tracking-wider text-gray-500">Nom complet</label>
        <input
          type="text"
          placeholder="Ex: Mohamed Ben Ali"
          {...register("nom")}
          className={`w-full bg-gray-50/50 border ${errors.nom ? 'border-red-400 focus:ring-red-100' : 'border-gray-200 focus:border-secondary focus:ring-teal-100'} p-3 rounded-xl focus:outline-none focus:ring-4 transition-all text-dark font-body text-sm`}
        />
        {errors.nom && <p className="text-red-500 text-xs font-medium pl-1">{errors.nom.message}</p>}
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-menu font-bold uppercase tracking-wider text-gray-500">Adresse Email</label>
        <input
          type="email"
          placeholder="Ex: mohamed@email.com"
          {...register("email")}
          className={`w-full bg-gray-50/50 border ${errors.email ? 'border-red-400 focus:ring-red-100' : 'border-gray-200 focus:border-secondary focus:ring-teal-100'} p-3 rounded-xl focus:outline-none focus:ring-4 transition-all text-dark font-body text-sm`}
        />
        {errors.email && <p className="text-red-500 text-xs font-medium pl-1">{errors.email.message}</p>}
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-menu font-bold uppercase tracking-wider text-gray-500">Numéro de Téléphone</label>
        <input
          type="text"
          placeholder="Ex: +216 98 123 456"
          {...register("telephone")}
          className={`w-full bg-gray-50/50 border ${errors.telephone ? 'border-red-400 focus:ring-red-100' : 'border-gray-200 focus:border-secondary focus:ring-teal-100'} p-3 rounded-xl focus:outline-none focus:ring-4 transition-all text-dark font-body text-sm`}
        />
        {errors.telephone && <p className="text-red-500 text-xs font-medium pl-1">{errors.telephone.message}</p>}
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-menu font-bold uppercase tracking-wider text-gray-500">Votre Message</label>
        <textarea
          placeholder="Comment pouvons-nous vous aider ?"
          {...register("message")}
          className={`w-full bg-gray-50/50 border ${errors.message ? 'border-red-400 focus:ring-red-100' : 'border-gray-200 focus:border-secondary focus:ring-teal-100'} p-3 rounded-xl focus:outline-none focus:ring-4 transition-all text-dark font-body text-sm resize-none`}
          rows="4"
        />
        {errors.message && <p className="text-red-500 text-xs font-medium pl-1">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primary text-dark font-menu font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-amber-500/10 hover:bg-amber-500 hover:-translate-y-0.5 transition-all duration-300 flex justify-center items-center gap-2 cursor-pointer disabled:opacity-50"
      >
        <FaPaperPlane size={14} />
        <span>{isSubmitting ? "Envoi en cours..." : "Envoyer le message"}</span>
      </button>
    </form>
  );
}