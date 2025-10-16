import { getFormations } from "@/services/formation";
export default async function FormationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const formations = await getFormations();
  const formation = formations.find((formation) => formation.id === parseInt(id));
  if (!formation) {
    return <div className="flex items-center justify-center">Formation non trouvée</div>;
  }
  return (
    <div className="flex">
      <div className="flex items-center justify-center bg-red-500">
        <img src="https://picsum.photos/200/300" alt="formation image" />
      </div>
      <div className="flex items-center justify-center bg-blue-500">
        <h1>{formation?.title}</h1>
        <p>{formation?.pricing}</p>
      </div>
    </div>
  );
}
