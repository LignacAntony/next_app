import "server-only";
import { initializeApp, cert, getApps, getApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import serviceAccount from "./next-app-cours-930fa93f37ed.json";

const adminApp =
  getApps().length === 0
    ? initializeApp(
        {
          credential: cert(serviceAccount),
        },
        "admin-app",
      )
    : getApp("admin-app");

const adminAuth = getAuth(adminApp);
export { adminApp, adminAuth };
