import Link from "next/link";
import { getFormations } from "@/services/formation";

export default async function FormationsLayout({ children }: { children: React.ReactNode }) {
  const formations = await getFormations();
  return (
    <div className="flex flex-col w-full">
      <nav>
        {formations.map((formation) => (
          <Link key={formation.id} href={`/formations/${formation.id}`}>
            {formation.title}
          </Link>
        ))}
      </nav>
      <div className="flex-1">{children}</div>
    </div>
  );
}
