import { Selection, validRange } from './quran';
import { RECITERS } from './audio';
import { TEMPLATES } from './templates';

export interface Project {
  id: string;
  name: string;
  selection: Selection;
  reciterId: string;
  templateId: string;
  createdAt: number;
  updatedAt: number;
}

const DB = 'quran-motion';
const STORE = 'projects';

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 2);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('settings')) db.createObjectStore('settings');
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export function isValidProject(p: Partial<Project>): p is Project {
  return !!p.id && typeof p.name === 'string' && !!p.selection &&
    validRange(p.selection.surah, p.selection.from, p.selection.to) &&
    RECITERS.some((r) => r.id === p.reciterId) &&
    TEMPLATES.some((t) => t.id === p.templateId);
}

export async function saveProject(p: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Promise<Project> {
  const now = Date.now();
  const project: Project = {
    ...p,
    id: `${now}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: now,
    updatedAt: now,
  };
  if (!isValidProject(project)) throw new Error('Invalid project');
  const db = await open();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).put(project);
    tx.oncomplete = () => resolve(project);
    tx.onerror = () => reject(tx.error);
  });
}

export async function listProjects(): Promise<Project[]> {
  const db = await open();
  return new Promise((resolve, reject) => {
    const r = db.transaction(STORE).objectStore(STORE).getAll();
    r.onsuccess = () => resolve(
      (r.result as Project[]).filter(isValidProject).sort((a, b) => b.updatedAt - a.updatedAt)
    );
    r.onerror = () => reject(r.error);
  });
}

export async function deleteProject(id: string): Promise<void> {
  const db = await open();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
