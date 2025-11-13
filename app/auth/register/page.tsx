"use client";

import { useContext } from "react";
import { AuthContext } from "@/components/providers/auth-provider";

export default function RegisterPage() {
  const { register } = useContext(AuthContext);
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = form.email.value;
    const password = form.password.value;
    register(email, password);
  };

  return (
    <div>
      <h1>Register</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input name="email" id="email" type="email" placeholder="Email" />
        <label htmlFor="password">Password</label>
        <input name="password" id="password" type="password" placeholder="Password" />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
