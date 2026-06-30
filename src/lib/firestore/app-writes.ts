import { FieldValue, type Firestore } from 'firebase-admin/firestore';
import { appCollection } from '../firebase/collections';

/**
 * Create a new document in the workspace table.
 * If customId is provided, it uses it as the document ID; otherwise, Firestore generates a random ID.
 */
export async function createDocument(
  db: Firestore,
  tableName: string,
  data: Record<string, any>,
  customId?: string
): Promise<string> {
  const collectionRef = appCollection(db, tableName);
  const enrichedData = {
    ...data,
    createdAt: data.createdAt || FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  };

  if (customId) {
    const docRef = collectionRef.doc(customId);
    await docRef.set(enrichedData);
    return customId;
  } else {
    const docRef = await collectionRef.add(enrichedData);
    return docRef.id;
  }
}

/**
 * Update an existing document by ID in a workspace table.
 */
export async function updateDocument(
  db: Firestore,
  tableName: string,
  docId: string,
  data: Record<string, any>
): Promise<void> {
  const docRef = appCollection(db, tableName).doc(docId);
  const updateData = {
    ...data,
    updatedAt: FieldValue.serverTimestamp(),
  };
  await docRef.update(updateData);
}

/**
 * Delete a document by ID in a workspace table.
 */
export async function deleteDocument(
  db: Firestore,
  tableName: string,
  docId: string
): Promise<void> {
  const docRef = appCollection(db, tableName).doc(docId);
  await docRef.delete();
}

/**
 * Bulk writes documents using a Firestore Batch transaction.
 */
export async function batchSetDocuments(
  db: Firestore,
  tableName: string,
  documents: { id: string; data: Record<string, any> }[]
): Promise<void> {
  const batch = db.batch();
  const collectionRef = appCollection(db, tableName);

  for (const doc of documents) {
    const docRef = collectionRef.doc(doc.id);
    batch.set(
      docRef,
      {
        ...doc.data,
        createdAt: doc.data.createdAt || FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true }
    );
  }

  await batch.commit();
}
