import React, { useState, useEffect } from 'react';
import { useObra } from '../contexts/ObraContext';
import { getAll } from '../db/database';
import type { CategoriaQuantitativo, ItemQuantitativo, UnidadeMedida } from '../types';
import { Search, ChevronDown, ChevronUp, BarChart3 } from 'lucide-react';

export default function QuantitativosPage() {
  const { selectedObra } = useObra();
  const [categorias, setCategorias] = useState<CategoriaQuantitativo[]>([]);
  const [itens, setItens] = useState<ItemQuantitativo[]>([]);
  const [unidades, setUnidades] = useState<UnidadeMedida[]>([]);
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<Set<string>>(new Set(['cat_areas']));

  useEffect(() => {
    if (!selectedObra) return;
    Promise.all([
      getAll<CategoriaQuantitativo>('categorias'),
      getAll<ItemQuantitativo>('quantitativos'),
      getAll<UnidadeMedida>('unidades'),
    ]).then(([c, i, u]) => {
      const id = selectedObra.id;
      setCategorias(c.filter(x => x.obraId === id).sort((a, b) => a.ordem - b.ordem));
      setItens(i.filter(x => x.obraId === id));
      setUnidades(u);
    });
  }, [selectedObra]);

  if (!selectedObra) return <div className="p-4 text-surface-400">Selecione uma obra primeiro.</div>;

  const toggleCat = (id: string) => {
    setExpanded(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const getUnidade = (id: string) => unidades.find(u => u.id === id)?.codigo ?? id;

  const filteredItens = search
    ? itens.filter(i => i.descricao.toLowerCase().includes(search.toLowerCase()))
    : itens;

  return (
    <div className="flex flex-col h-full">
      {/* Search bar */}
      <div className="sticky top-0 bg-surface-900 border-b border-surface-700 p-3 z-10">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar item..."
            className="input-field pl-8 py-2.5 text-sm"
          />
        </div>
        <div className="flex items-center justify-between mt-2 px-1">
          <span className="text-xs text-surface-400">{itens.length} itens em {categorias.length} categorias</span>
          <div className="flex items-center gap-1 text-xs text-primary-400">
            <BarChart3 size={12} />
            <span>Quantitativos Terrasul K02</span>
          </div>
        </div>
      </div>

      <div className="overflow-y-auto flex-1 p-4 pb-20 lg:pb-6 space-y-2">
        {search ? (
          <div className="space-y-2">
            {filteredItens.map(item => (
              <ItemRow key={item.id} item={item} getUnidade={getUnidade} />
            ))}
            {filteredItens.length === 0 && (
              <p className="text-surface-400 text-center py-8">Nenhum item encontrado.</p>
            )}
          </div>
        ) : (
          categorias.map(cat => {
            const catItens = itens.filter(i => i.categoriaId === cat.id);
            const isOpen = expanded.has(cat.id);
            return (
              <div key={cat.id} className="card p-0 overflow-hidden">
                <button
                  onClick={() => toggleCat(cat.id)}
                  className="w-full flex items-center justify-between p-4 hover:bg-surface-700 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white">{cat.nome}</span>
                    <span className="text-xs text-surface-500">({catItens.length})</span>
                  </div>
                  {isOpen ? <ChevronUp size={16} className="text-surface-400" /> : <ChevronDown size={16} className="text-surface-400" />}
                </button>
                {isOpen && (
                  <div className="border-t border-surface-700 divide-y divide-surface-700">
                    {catItens.map(item => (
                      <ItemRow key={item.id} item={item} getUnidade={getUnidade} />
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

function ItemRow({ item, getUnidade }: { item: ItemQuantitativo; getUnidade: (id: string) => string }) {
  return (
    <div className="flex items-center justify-between px-4 py-3 hover:bg-surface-700/50">
      <div className="flex-1 min-w-0 mr-3">
        {item.codigoReferencia && (
          <span className="text-xs font-mono text-primary-400 mr-1">[{item.codigoReferencia}]</span>
        )}
        <span className="text-sm text-surface-100">{item.descricao}</span>
      </div>
      <div className="text-right flex-shrink-0">
        <span className="text-sm font-semibold text-white">{item.quantidadeProjetada}</span>
        <span className="text-xs text-surface-400 ml-1">{getUnidade(item.unidadeId)}</span>
      </div>
    </div>
  );
}
