import { openDB } from 'idb';

const DB_NAME = 'hebrew-game-db';
const STORE = 'words';

async function getDB() {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      const store = db.createObjectStore(STORE, { keyPath: 'id' });
      store.createIndex('created_date', 'created_date');
    },
  });
}

export const WordStorage = {
  async list(_sortKey, limit = 200) {
    const db = await getDB();
    const all = await db.getAll(STORE);
    return all
      .sort((a, b) => new Date(b.created_date) - new Date(a.created_date))
      .slice(0, limit);
  },

  async create({ word, image_url, points }) {
    const db = await getDB();
    const record = {
      id: crypto.randomUUID(),
      word,
      image_url,
      points,
      created_date: new Date().toISOString(),
    };
    await db.add(STORE, record);
    return record;
  },
};
