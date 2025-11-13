"use client";

import { useContext } from "react";
import { AuthContext } from "@/components/providers/auth-provider";
import { redirect } from "next/navigation";

export default function LoginPage() {
  const { login, user } = useContext(AuthContext);
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = form.email.value;
    const password = form.password.value;
    login(email, password);
  };

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input name="email" id="email" type="email" placeholder="Email" />
        <label htmlFor="password">Password</label>
        <input name="password" id="password" type="password" placeholder="Password" />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
