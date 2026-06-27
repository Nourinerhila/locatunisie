
import logements from "@/app/data/logements";
import DetailsLogementCard from "../../components/DetailsLogementCard";

export default async function DetailsPage({ params }) {
  const { id } = await params;

  const logement = logements.find(
    (item) => item.id === Number(id)
  );

  if (!logement) {
    return (
      <h1 className="text-center text-2xl mt-10">
        Logement introuvable
      </h1>
    );
  }

  return (
    <main className="container mx-auto p-6">
      <DetailsLogementCard logement={logement} />
    </main>
  );
}