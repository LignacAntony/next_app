import { formations } from "./data";

export default function FormationsPage() {
  return (
    <>
      <h1>Formations</h1>
      <div className="flex gap-4 ">
        {formations.map((formation) => (
          <div key={formation.id} className="border shadow-sm flex flex-col items-center gap-2">
            <h2>{formation.title}</h2>
            <p>{formation.pricing}</p>
            <a
              href={`/formations/${formation.id}`}
              className="bg-green-500 text-white p-2 rounded-md"
            >
              Voir la formation
            </a>
          </div>
        ))}
      </div>
    </>
  );
}
