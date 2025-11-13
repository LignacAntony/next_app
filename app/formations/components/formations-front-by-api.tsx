"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import api from "../../../services/api";

type Formation = {
  id: number;
  title: string;
  pricing: string;
};

export default function FormationFrontByAPI() {
  const [formations, setFormations] = useState<Formation[]>([]);
  useEffect(() => {
    async function grapFormations() {
      const response = await api.request("/api/formations");
      const data = await response.json();
      setFormations(data);
    }
    grapFormations();
  }, []);
  return (
    <div className="flex gap-4 ">
      {formations.map((formation) => (
        <div key={formation.id} className="border shadow-sm flex flex-col items-center gap-2">
          <h2>{formation.title}</h2>
          <p>{formation.pricing}</p>
          <Link
            href={`/formations/${formation.id}`}
            className="bg-pink-500 text-white p-2 rounded-md"
          >
            Voir la formation
          </Link>
        </div>
      ))}
    </div>
  );
}
