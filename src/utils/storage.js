const DB_NAME = 'birthday_surprise_db';
const DB_VERSION = 1;
const CONTENT_STORE = 'content';
const MEDIA_STORE = 'media';
const CONTENT_KEY = 'site_content';
const MUSIC_KEY = 'background_music';
const MUSIC_PREFS_KEY = 'birthday_surprise_music_prefs';

function openDB() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is not supported in this browser.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(CONTENT_STORE)) {
        db.createObjectStore(CONTENT_STORE);
      }
      if (!db.objectStoreNames.contains(MEDIA_STORE)) {
        db.createObjectStore(MEDIA_STORE);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Failed to open IndexedDB.'));
  });
}

export async function loadSavedContent() {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(CONTENT_STORE, 'readonly');
      const store = tx.objectStore(CONTENT_STORE);
      const req = store.get(CONTENT_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
      tx.oncomplete = () => db.close();
    });
  } catch (err) {
    console.warn('Could not load saved content from IndexedDB:', err);
    return null;
  }
}

export async function saveContent(content) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(CONTENT_STORE, 'readwrite');
    const store = tx.objectStore(CONTENT_STORE);
    const req = store.put(content, CONTENT_KEY);
    req.onsuccess = () => resolve(true);
    req.onerror = () => reject(req.error);
    tx.oncomplete = () => db.close();
  });
}

export async function saveMusicTrack(track) {
  // track: { name: string, type: string, blob: Blob, updatedAt: number }
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(MEDIA_STORE, 'readwrite');
    const store = tx.objectStore(MEDIA_STORE);
    const req = store.put(track, MUSIC_KEY);
    req.onsuccess = () => resolve(true);
    req.onerror = () => reject(req.error);
    tx.oncomplete = () => db.close();
  });
}

export async function loadMusicTrack() {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(MEDIA_STORE, 'readonly');
      const store = tx.objectStore(MEDIA_STORE);
      const req = store.get(MUSIC_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
      tx.oncomplete = () => db.close();
    });
  } catch (err) {
    console.warn('Could not load music track from IndexedDB:', err);
    return null;
  }
}

export async function removeMusicTrack() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(MEDIA_STORE, 'readwrite');
    const store = tx.objectStore(MEDIA_STORE);
    const req = store.delete(MUSIC_KEY);
    req.onsuccess = () => resolve(true);
    req.onerror = () => reject(req.error);
    tx.oncomplete = () => db.close();
  });
}

export async function clearAllStoredData() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([CONTENT_STORE, MEDIA_STORE], 'readwrite');
    tx.objectStore(CONTENT_STORE).clear();
    tx.objectStore(MEDIA_STORE).clear();
    tx.oncomplete = () => {
      db.close();
      resolve(true);
    };
    tx.onerror = () => reject(tx.error);
  });
}

export function loadMusicPrefs() {
  try {
    const raw = localStorage.getItem(MUSIC_PREFS_KEY);
    if (!raw) return { volume: 0.7, muted: false };
    const parsed = JSON.parse(raw);
    return {
      volume: typeof parsed.volume === 'number' ? Math.min(1, Math.max(0, parsed.volume)) : 0.7,
      muted: Boolean(parsed.muted),
    };
  } catch {
    return { volume: 0.7, muted: false };
  }
}

export function saveMusicPrefs(prefs) {
  try {
    localStorage.setItem(MUSIC_PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota / private mode issues
  }
}
