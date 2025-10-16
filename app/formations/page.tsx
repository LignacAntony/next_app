import { getFormations } from "@/services/formation";
import Link from "next/link";
import FormationFrontByAPI from "./components/formations-front-by-api";
import FormationFrontByStream from "./components/formations-front-by-stream";
export default async function FormationsPage() {
  const formations = await getFormations();
  const streamFormations = getFormations();
  return (
    <>
      <h1>Formations</h1>
      <div className="flex gap-4 ">
        {formations.map((formation) => (
          <div key={formation.id} className="border shadow-sm flex flex-col items-center gap-2">
            <h2>{formation.title}</h2>
            <p>{formation.pricing}</p>
            <Link
              href={`/formations/${formation.id}`}
              className="bg-green-500 text-white p-2 rounded-md"
            >
              Voir la formation
            </Link>
          </div>
        ))}
      </div>
      <div>
        <h2>Formation Front By API</h2>
        <FormationFrontByAPI />
        <h2>Formation Front By Stream</h2>
        <FormationFrontByStream formations={streamFormations} />
      </div>
    </>
  );
}
