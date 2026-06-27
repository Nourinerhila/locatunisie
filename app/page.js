import Link from "next/link";

export default function Home() {
  return (
    <section
      className="relative flex-grow w-full bg-cover bg-center flex flex-col justify-center items-center text-white px-4 py-20"
      style={{
        backgroundImage: "linear-gradient(rgba(15, 23, 42, 0.6), rgba(15, 23, 42, 0.6)), url('/images/banner.jpg')",
      }}
    >
      <div className="max-w-4xl text-center space-y-6 relative z-10">
        <h1 className="text-4xl md:text-6xl font-title font-bold tracking-tight leading-tight">
          Trouvez votre logement <span className="text-primary">idéal</span> en Tunisie
        </h1>
        
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-light">
          Des villas de rêve au bord de la mer aux appartements modernes en centre-ville. Réservez en toute confiance.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link
            href="/logements"
            className="w-full sm:w-auto bg-primary text-dark font-menu font-semibold px-8 py-4 rounded-xl shadow-lg hover:bg-amber-500 hover:-translate-y-0.5 transition-all duration-300 text-center"
          >
            Découvrir les logements
          </Link>

          <Link
            href="/contact"
            className="w-full sm:w-auto bg-white/10 backdrop-blur-md border border-white/20 text-white font-menu font-medium px-8 py-4 rounded-xl hover:bg-white/20 hover:-translate-y-0.5 transition-all duration-300 text-center"
          >
            Contactez-nous
          </Link>
        </div>
      </div>
    </section>
  );
}