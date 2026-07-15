import { addDoc, collection, deleteDoc, doc, onSnapshot, query, serverTimestamp, updateDoc, where } from "firebase/firestore";
import { db } from "@/lib/firebase";

export type CategoryBudget = { id: string; userId: string; month: string; category: string; limit: number };
function budgets(userId: string) { if (!db) throw new Error("Firebase is not configured."); return collection(db, "users", userId, "budgets"); }
export function subscribeToBudgets(userId: string, month: string, next: (items: CategoryBudget[]) => void, error: (reason: Error) => void) { return onSnapshot(query(budgets(userId), where("month", "==", month)), snapshot => next(snapshot.docs.map(value => ({ id: value.id, ...value.data() }) as CategoryBudget)), error); }
export async function saveBudget(userId: string, month: string, category: string, limit: number, id?: string) { if (!db) throw new Error("Firebase is not configured."); const value = { userId, month, category, limit, updatedAt: serverTimestamp() }; if (id) await updateDoc(doc(db, "users", userId, "budgets", id), value); else await addDoc(budgets(userId), { ...value, createdAt: serverTimestamp() }); }
export async function removeBudget(userId: string, id: string) { if (!db) throw new Error("Firebase is not configured."); await deleteDoc(doc(db, "users", userId, "budgets", id)); }
