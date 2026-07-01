import { FieldValue, type Firestore } from 'firebase-admin/firestore';

import { appTemplate } from '@/templates/app';

export const TEMPLATE_COLLECTION = 'templates';
export const APP_TEMPLATE_ID = appTemplate.key;
export const TABLES_COLLECTION = 'tables';
export const RECORDS_COLLECTION = 'records';

export function appTemplateDoc(db: Firestore) {
  return db.collection(TEMPLATE_COLLECTION).doc(APP_TEMPLATE_ID);
}

export function appTableDoc(db: Firestore, name: string) {
  return appTemplateDoc(db).collection(TABLES_COLLECTION).doc(name);
}

export function appCollection(db: Firestore, name: string) {
  return appTableDoc(db, name).collection(RECORDS_COLLECTION);
}

export async function ensureSeedData(db: Firestore) {
  const usersCollection = appCollection(db, 'users');
  
  const checkAdmin = await usersCollection.where('email', '==', 'admin@jobportal.local').get();
  if (checkAdmin.empty) {
    await usersCollection.add({
      displayName: 'Admin Manager',
      email: 'admin@jobportal.local',
      role: 'admin',
      phone: '9876543210',
      password: 'password123',
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });
  }

  const checkRecruiter = await usersCollection.where('email', '==', 'recruiter@techcorp.local').get();
  if (checkRecruiter.empty) {
    await usersCollection.add({
      displayName: 'Sarah Jenkins',
      email: 'recruiter@techcorp.local',
      role: 'employer',
      phone: '9988776655',
      password: 'password123',
      companyName: 'TechCorp Solutions',
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });
  }

  const checkCandidate = await usersCollection.where('email', '==', 'candidate@jobportal.local').get();
  if (checkCandidate.empty) {
    await usersCollection.add({
      displayName: 'John Doe',
      email: 'candidate@jobportal.local',
      role: 'candidate',
      phone: '9136524899',
      password: 'password123',
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });
  }
}

export async function ensureAppTables(db: Firestore) {
  const batch = db.batch();
  batch.set(
    appTemplateDoc(db),
    {
      key: appTemplate.key,
      label: appTemplate.label,
      updatedAt: FieldValue.serverTimestamp(),
    },
    { merge: true },
  );

  for (const table of appTemplate.tables) {
    batch.set(
      appTableDoc(db, table.key),
      {
        key: table.key,
        label: table.label,
        order: table.order,
        fields: table.fields,
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true },
    );
  }

  await batch.commit();
  await ensureSeedData(db);
}

