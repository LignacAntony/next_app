import { UserRecord } from "firebase-admin/auth";
import { adminAuth } from "./firebase-back";

export default async function getUser(uid: string): Promise<UserRecord> {
  return await adminAuth.getUser(uid);
}