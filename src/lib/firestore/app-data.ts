import { type Firestore, type WhereFilterOp } from 'firebase-admin/firestore';
import { appCollection } from '../firebase/collections';

export interface FirestoreDocument {
  id: string;
  [key: string]: any;
}

/**
 * List all documents from a specific workspace table.
 */
export async function listDocuments(
  db: Firestore,
  tableName: string,
  orderByField?: string,
  direction: 'asc' | 'desc' = 'asc'
): Promise<FirestoreDocument[]> {
  let ref: any = appCollection(db, tableName);
  if (orderByField) {
    ref = ref.orderBy(orderByField, direction);
  }
  const snapshot = await ref.get();
  return snapshot.docs.map((doc: any) => ({
    id: doc.id,
    ...doc.data(),
  }));
}

/**
 * Get a single document from a table by document ID.
 */
export async function getDocument(
  db: Firestore,
  tableName: string,
  docId: string
): Promise<FirestoreDocument | null> {
  const docRef = appCollection(db, tableName).doc(docId);
  const docSnap = await docRef.get();
  if (!docSnap.exists) {
    return null;
  }
  return {
    id: docSnap.id,
    ...docSnap.data(),
  };
}

/**
 * Query documents from a table using dynamic filters.
 */
export async function queryDocuments(
  db: Firestore,
  tableName: string,
  filters: { field: string; op: WhereFilterOp; value: any }[],
  orderByField?: string,
  direction: 'asc' | 'desc' = 'asc',
  limitCount?: number
): Promise<FirestoreDocument[]> {
  let query: any = appCollection(db, tableName);
  
  for (const filter of filters) {
    query = query.where(filter.field, filter.op, filter.value);
  }

  if (orderByField) {
    query = query.orderBy(orderByField, direction);
  }

  if (limitCount) {
    query = query.limit(limitCount);
  }

  const snapshot = await query.get();
  return snapshot.docs.map((doc: any) => ({
    id: doc.id,
    ...doc.data(),
  }));
}

/**
 * Retrieve total document count in a workspace table.
 */
export async function getDocumentCount(db: Firestore, tableName: string): Promise<number> {
  const collRef = appCollection(db, tableName);
  const snapshot = await collRef.count().get();
  return snapshot.data().count;
}
