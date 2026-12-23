import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase";

export type RSVPInput = {
  name: string;
  attending: "yes" | "no";
  guests: number;
  events: string[];
  message: string;
};

export async function submitRSVP(data: RSVPInput) {
  const db = getFirebaseDb();
  if (!db) {
    const key = "royal-wedding-rsvp-demo";
    const existing = JSON.parse(localStorage.getItem(key) || "[]");
    existing.push({ ...data, createdAt: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(existing));
    return { mode: "demo" as const };
  }
  await addDoc(collection(db, "wedding-rsvps"), { ...data, createdAt: serverTimestamp() });
  return { mode: "firebase" as const };
}
