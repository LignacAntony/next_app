"use client";

import { createContext, useEffect, useState } from "react";
import { auth } from "@services/firebase-client";
import {
  createUserWithEmailAndPassword,
  getIdToken,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import api from "../../services/api";

type AuthContextValue = {
  user: User | null;
  register: (email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const defaultValue: AuthContextValue = {
  user: null,
  register: async () => {},
  login: async () => {},
  logout: async () => {},
};

export const AuthContext = createContext<AuthContextValue>(defaultValue);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        const token = await getIdToken(currentUser, true);
        api.token = token;
      } else {
        api.token = null;
      }
      setReady(true);
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);
  const register = async (email: string, password: string) => {
    const credentials = await createUserWithEmailAndPassword(auth, email, password);
    setUser(credentials.user);
  };
  const login = async (email: string, password: string) => {
    const credentials = await signInWithEmailAndPassword(auth, email, password);
    setUser(credentials.user);
  };

  const logout = async () => {
    await signOut(auth);
    api.token = null;
    setUser(null);
  };
  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {ready && children}
      {!ready && <div>Loading...</div>}
    </AuthContext.Provider>
  );
};
