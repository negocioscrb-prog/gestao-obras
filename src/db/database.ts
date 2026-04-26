import { openDB, type IDBPDatabase } from 'idb';
import * as seed from '../data/terrasulK02';

const DB_NAME = 'gestao-obras-db';
const DB_VERSION = 1;

let db: IDBPDatabase | null = null;

export async function getDB(): Promise<IDBPDatabase> {
  if (db) return db;
  db = await openDB(DB_NAME, DB_VERSION, {
    upgrade(database) {
      const stores = [
        { name: 'obras', keyPath: 'id' },
        { name: 'ambientes', keyPath: 'id' },
        { name: 'pessoas', keyPath: 'id' },
        { name: 'equipe', keyPath: 'id' },
        { name: 'documentos', keyPath: 'id' },
        { name: 'renders', keyPath: 'id' },
        { name: 'unidades', keyPath: 'id' },
        { name: 'categorias', keyPath: 'id' },
        { name: 'quantitativos', keyPath: 'id' },
        { name: 'modelosConstrutivos', keyPath: 'id' },
        { name: 'etapasModelos', keyPath: 'id' },
        { name: 'fasesCronograma', keyPath: 'id' },
        { name: 'tarefasCronograma', keyPath: 'id' },
        { name: 'diarios', keyPath: 'id' },
        { name: 'atividades', keyPath: 'id' },
        { name: 'climaPeriodos', keyPath: 'id' },
        { name: 'ocorrencias', keyPath: 'id' },
        { name: 'pendencias', keyPath: 'id' },
        { name: 'cameras', keyPath: 'id' },
        { name: 'session', keyPath: 'key' },
      ];
      for (const s of stores) {
        if (!database.objectStoreNames.contains(s.name)) {
          database.createObjectStore(s.name, { keyPath: s.keyPath });
        }
      }
    }
  });
  return db;
}

export async function seedDatabase(): Promise<void> {
  const database = await getDB();
  
  // Check if already seeded
  const existingObra = await database.get('obras', seed.OBRA_ID);
  if (existingObra) return;
  
  const tx = database.transaction(
    ['obras', 'ambientes', 'pessoas', 'equipe', 'documentos', 'renders',
     'unidades', 'categorias', 'quantitativos', 'modelosConstrutivos', 'etapasModelos',
     'fasesCronograma', 'tarefasCronograma', 'diarios', 'atividades', 'climaPeriodos',
     'ocorrencias', 'pendencias', 'cameras'],
    'readwrite'
  );
  
  const puts = [
    ...seed.obras.map(o => tx.objectStore('obras').put(o)),
    ...seed.ambientes.map(a => tx.objectStore('ambientes').put(a)),
    ...seed.pessoas.map(p => tx.objectStore('pessoas').put(p)),
    ...seed.equipe.map(e => tx.objectStore('equipe').put(e)),
    ...seed.documentos.map(d => tx.objectStore('documentos').put(d)),
    ...seed.renders.map(r => tx.objectStore('renders').put(r)),
    ...seed.unidades.map(u => tx.objectStore('unidades').put(u)),
    ...seed.categorias.map(c => tx.objectStore('categorias').put(c)),
    ...seed.quantitativos.map(q => tx.objectStore('quantitativos').put(q)),
    ...seed.modelosConstrutivos.map(m => tx.objectStore('modelosConstrutivos').put(m)),
    ...seed.etapasModelos.map(e => tx.objectStore('etapasModelos').put(e)),
    ...seed.fasesCronograma.map(f => tx.objectStore('fasesCronograma').put(f)),
    ...seed.tarefasCronograma.map(t => tx.objectStore('tarefasCronograma').put(t)),
    ...seed.diarios.map(d => tx.objectStore('diarios').put(d)),
    ...seed.atividades.map(a => tx.objectStore('atividades').put(a)),
    ...seed.climaPeriodos.map(c => tx.objectStore('climaPeriodos').put(c)),
    ...seed.ocorrencias.map(o => tx.objectStore('ocorrencias').put(o)),
    ...seed.pendencias.map(p => tx.objectStore('pendencias').put(p)),
    ...seed.cameras.map(c => tx.objectStore('cameras').put(c)),
  ];
  
  await Promise.all(puts);
  await tx.done;
}

export async function getAll<T>(storeName: string): Promise<T[]> {
  const database = await getDB();
  return database.getAll(storeName) as Promise<T[]>;
}

export async function getById<T>(storeName: string, id: string): Promise<T | undefined> {
  const database = await getDB();
  return database.get(storeName, id) as Promise<T | undefined>;
}

export async function putItem<T>(storeName: string, item: T): Promise<void> {
  const database = await getDB();
  await database.put(storeName, item);
}

export async function deleteItem(storeName: string, id: string): Promise<void> {
  const database = await getDB();
  await database.delete(storeName, id);
}

export async function getByIndex<T>(storeName: string, items: T[], filterFn: (item: T) => boolean): Promise<T[]> {
  return items.filter(filterFn);
}
