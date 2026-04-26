import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { getDB, seedDatabase, getAll } from '../db/database';
import type { Obra } from '../types';

interface ObraContextValue {
  obras: Obra[];
  selectedObra: Obra | null;
  isLoading: boolean;
  selectObra: (obra: Obra) => void;
  refreshObras: () => Promise<void>;
}

const ObraContext = createContext<ObraContextValue | null>(null);

export function ObraProvider({ children }: { children: ReactNode }) {
  const [obras, setObras] = useState<Obra[]>([]);
  const [selectedObra, setSelectedObra] = useState<Obra | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshObras = async () => {
    try {
      await seedDatabase();
      const all = await getAll<Obra>('obras');
      setObras(all);
      // Restore selected from session
      const db = await getDB();
      const session = await db.get('session', 'current');
      if (session?.selectedObraId) {
        const found = all.find(o => o.id === session.selectedObraId);
        if (found) setSelectedObra(found);
      }
    } catch (e) {
      console.error('Error loading obras', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { refreshObras(); }, []);

  const selectObra = (obra: Obra) => {
    setSelectedObra(obra);
    (async () => {
      try {
        const db = await getDB();
        const session = await db.get('session', 'current');
        await db.put('session', { ...(session ?? {}), key: 'current', selectedObraId: obra.id });
      } catch { }
    })();
  };

  return (
    <ObraContext.Provider value={{ obras, selectedObra, isLoading, selectObra, refreshObras }}>
      {children}
    </ObraContext.Provider>
  );
}

export function useObra(): ObraContextValue {
  const ctx = useContext(ObraContext);
  if (!ctx) throw new Error('useObra must be used inside ObraProvider');
  return ctx;
}
