import type { UserProgressState } from '../types/progress';

const DB_NAME = 'java_dsa_command_centre_db';
const DB_VERSION = 1;
const STORE_NAME = 'kv_store';
const STATE_KEY = 'user_progress_v2';
const QUEUE_KEY = 'offline_sync_queue';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('IndexedDB open failed'));
  });
}

export async function idbGet<T>(key: string): Promise<T | null> {
  try {
    const db = await openDb();
    return await new Promise<T | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as T | undefined) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function idbSet<T>(key: string, value: T): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(value, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Fallback handled by localStorage mirror
  }
}

export async function loadProgressFromIdb(): Promise<UserProgressState | null> {
  return idbGet<UserProgressState>(STATE_KEY);
}

export async function saveProgressToIdb(state: UserProgressState): Promise<void> {
  await idbSet(STATE_KEY, state);
}

export async function getOfflineSyncPending(): Promise<boolean> {
  const val = await idbGet<boolean>(QUEUE_KEY);
  return Boolean(val);
}

export async function setOfflineSyncPending(pending: boolean): Promise<void> {
  await idbSet(QUEUE_KEY, pending);
}
