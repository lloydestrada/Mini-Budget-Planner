import {
  Timestamp,
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

export type TransactionType = "income" | "expense";
export type BudgetTransaction = {
  id: string;
  userId: string;
  type: TransactionType;
  title: string;
  amount: number;
  category: string;
  date: string;
  notes: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
};
export type TransactionInput = Omit<BudgetTransaction, "id" | "userId" | "createdAt" | "updatedAt">;

function transactionCollection(userId: string) {
  if (!db) throw new Error("Firebase is not configured.");
  return collection(db, "users", userId, "transactions");
}

export function subscribeToTransactions(userId: string, onData: (items: BudgetTransaction[]) => void, onError: (error: Error) => void) {
  const transactionsQuery = query(transactionCollection(userId), orderBy("date", "desc"));
  return onSnapshot(transactionsQuery, { includeMetadataChanges: true }, (snapshot) => {
    onData(snapshot.docs.map((item) => ({ id: item.id, ...item.data() }) as BudgetTransaction));
  }, onError);
}

export async function addTransaction(userId: string, input: TransactionInput) {
  await addDoc(transactionCollection(userId), { ...input, userId, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
}

export async function updateTransaction(userId: string, id: string, input: TransactionInput) {
  if (!db) throw new Error("Firebase is not configured.");
  await updateDoc(doc(db, "users", userId, "transactions", id), { ...input, userId, updatedAt: serverTimestamp() });
}

export async function deleteTransaction(userId: string, id: string) {
  if (!db) throw new Error("Firebase is not configured.");
  await deleteDoc(doc(db, "users", userId, "transactions", id));
}
