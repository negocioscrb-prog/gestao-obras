import React, { useState, useEffect } from 'react';
import { useObra } from '../contexts/ObraContext';
import { getAll } from '../db/database';
import type { ModeloConstrutivo, EtapaModelo } from '../types';
import { Layers, ChevronDown, ChevronUp, CheckCircle, AlertCircle, Shield } from 'lucide-react';

const categoryColors: Record<string, string> = {
  'Fundacao': 'bg-amber-500/20 text-amber-400',
  'Estrutura': 'bg-blue-500/20 text-blue-400',
  'Alvenaria': 'bg-orange-500/20 text-orange-400',
  'Cobertura': 'bg-sky-500/20 text-sky-400',
  'Instalacoes Hidraulicas': 'bg-cyan-500/20 text-cyan-400',
  'Instalacoes Eletricas': 'bg-yellow-500/20 text-yellow-400',
  'Revestimento': 'bg-pink-500/20 text-pink-400',
  'Pisos': 'bg-lime-500/20 text-lime-400',
  'Pintura': 'bg-purple-500/20 text-purple-400',
  'Esquadrias': 'bg-indigo-500/20 text-indigo-400',
};

export default function ModelosPage() {
  const { selectedObra } = useObra();
  const [modelos, setModelos] = useState<ModeloConstrutivo[]>([]);
  const [etapas, setEtapas] = useState<EtapaModelo[]>([]);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [expandedEtapa, setExpandedEtapa] = useState<Set<string>>(new Set());

  useEffect(() => {
    Promise.all([
      getAll<ModeloConstrutivo>('modelosConstrutivos'),
      getAll<EtapaModelo>('etapasModelos'),
    ]).then(([m, e]) => {
      setModelos(m);
      setEtapas(e);
    });
  }, [selectedObra]);

  const toggle = (id: string) => setExpanded(prev => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  const toggleEtapa = (id: string) => setExpandedEtapa(prev => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  return (
    <div className="flex flex-col h-full">
      <div className="sticky top-0 bg-surface-900 border-b border-surface-700 p-3 z-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-base font-bold text-white">Modelos Construtivos</h1>
            <p className="text-xs text-surface-400">{modelos.length} modelos disponiveis</p>
          </div>
          <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
            <Layers size={16} className="text-purple-400" />
          </div>
        </div>
      </div>

      <div className="overflow-y-auto flex-1 p-4 pb-20 lg:pb-6 space-y-2">
        {modelos.map(m => {
          const modeloEtapas = etapas.filter(e => e.modeloId === m.id).sort((a, b) => a.ordem - b.ordem);
          const isOpen = expanded.has(m.id);
          const colorCls = categoryColors[m.categoria] ?? 'bg-surface-600/50 text-surface-300';
          return (
            <div key={m.id} className="card p-0 overflow-hidden">
              <button
                onClick={() => toggle(m.id)}
                className="w-full flex items-start gap-3 p-4 hover:bg-surface-700 transition-colors"
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${colorCls}`}>
                  <Layers size={16} />
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white">{m.titulo}</span>
                  </div>
                  <p className="text-xs text-surface-400 mt-0.5">{m.descricao}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="tag">{m.categoria}</span>
                    <span className="text-xs text-surface-500">{modeloEtapas.length} etapas</span>
                  </div>
                </div>
                {isOpen ? <ChevronUp size={16} className="text-surface-400 mt-1 flex-shrink-0" /> : <ChevronDown size={16} className="text-surface-400 mt-1 flex-shrink-0" />}
              </button>

              {isOpen && (
                <div className="border-t border-surface-700">
                  {modeloEtapas.map((etapa, idx) => {
                    const etapaOpen = expandedEtapa.has(etapa.id);
                    return (
                      <div key={etapa.id} className="border-b border-surface-700 last:border-0">
                        <button
                          onClick={() => toggleEtapa(etapa.id)}
                          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-surface-700/50 transition-colors"
                        >
                          <div className="w-6 h-6 rounded-full bg-surface-700 border border-surface-600 flex items-center justify-center flex-shrink-0">
                            <span className="text-xs font-medium text-surface-300">{idx + 1}</span>
                          </div>
                          <span className="flex-1 text-sm text-surface-200 text-left">{etapa.titulo}</span>
                          {etapaOpen ? <ChevronUp size={14} className="text-surface-500" /> : <ChevronDown size={14} className="text-surface-500" />}
                        </button>
                        {etapaOpen && (
                          <div className="px-4 pb-3 space-y-2 ml-9">
                            {etapa.criterioAceite && (
                              <div className="flex items-start gap-2">
                                <CheckCircle size={12} className="text-green-400 mt-0.5 flex-shrink-0" />
                                <div>
                                  <span className="text-xs font-medium text-green-400">Criterio de Aceite: </span>
                                  <span className="text-xs text-surface-300">{etapa.criterioAceite}</span>
                                </div>
                              </div>
                            )}
                            {etapa.epiNecessario && (
                              <div className="flex items-start gap-2">
                                <Shield size={12} className="text-yellow-400 mt-0.5 flex-shrink-0" />
                                <div>
                                  <span className="text-xs font-medium text-yellow-400">EPI: </span>
                                  <span className="text-xs text-surface-300">{etapa.epiNecessario}</span>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
