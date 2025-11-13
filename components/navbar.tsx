"use client";
import Link from "next/link";
import { useContext } from "react";
import { AuthContext } from "./providers/auth-provider";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  return (
    <nav className="flex justify-end gap-4 p-4 bg-amber-50 font-bold text-green-500">
      {user ? (
        <>
          <span>Bonjour {user.email}</span>
          <button onClick={logout}>Déconnexion</button>
        </>
      ) : (
        <Link href="/auth/login">Connexion</Link>
      )}
    </nav>
  );
}
