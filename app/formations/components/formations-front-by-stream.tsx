"use client";
import Link from "next/link";
import { use, useEffect, useState } from "react";

type Formation = {
  id: number;
  title: string;
  pricing: string;
};

export default function FormationFrontByStream({
  formations,
}: {
  formations: Promise<Formation[]>;
}) {
  const loadedFormations = use(formations);
  return (
    <div className="flex gap-4 ">
      {loadedFormations.map((formation) => (
        <div key={formation.id} className="border shadow-sm flex flex-col items-center gap-2">
          <h2>{formation.title}</h2>
          <p>{formation.pricing}</p>
          <Link
            href={`/formations/${formation.id}`}
            className="bg-purple-500 text-white p-2 rounded-md"
          >
            Voir la formation
          </Link>
        </div>
      ))}
    </div>
  );
}
