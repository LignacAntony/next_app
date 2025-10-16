import Link from "next/link";
import { formations } from "./data";


export default function FormationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col w-full">
      <nav>
        {formations.map((formation) => (
          <Link key={formation.id} href={`/formations/${formation.id}`}>
            {formation.title}
          </Link>
        ))}
      </nav>
      <div className="flex-1">
      {children}
    </div>
    </div>
  );
}