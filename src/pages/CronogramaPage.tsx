import React, { useState, useEffect } from 'react';
import { useObra } from '../contexts/ObraContext';
import { getAll } from '../db/database';
import type { FaseCronograma, TarefaCronograma } from '../types';
import { Calendar, ChevronDown, ChevronUp, CheckCircle, Clock, Circle, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';

const statusConfig: Record<string, { label: string; icon: React.FC<{ size: number; className: string }>; color: string }> = {
  CONCLUIDA: { label: 'Concluida', icon: CheckCircle as any, color: 'text-green-400' },
  EM_ANDAMENTO: { label: 'Em Andamento', icon: Clock as any, color: 'text-blue-400' },
  NAO_INICIADA: { label: 'Nao Iniciada', icon: Circle as any, color: 'text-surface-500' },
  ATRASADA: { label: 'Atrasada', icon: AlertCircle as any, color: 'text-red-400' },
};

function fmtDate(ms: number) {
  return format(new Date(ms), 'dd/MM');
}

export default function CronogramaPage() {
  const { selectedObra } = useObra();
  const [fases, setFases] = useState<FaseCronograma[]>([]);
  const [tarefas, setTarefas] = useState<TarefaCronograma[]>([]);
  const [expanded, setExpanded] = useState<Set<string>>(new Set(['f01', 'f02', 'f03']));

  useEffect(() => {
    if (!selectedObra) return;
    const id = selectedObra.id;
    Promise.all([
      getAll<FaseCronograma>('fasesCronograma'),
      getAll<TarefaCronograma>('tarefasCronograma'),
    ]).then(([f, t]) => {
      setFases(f.filter(x => x.obraId === id).sort((a, b) => a.ordem - b.ordem));
      setTarefas(t.filter(x => x.obraId === id));
    });
  }, [selectedObra]);

  if (!selectedObra) return <div className="p-4 text-surface-400">Selecione uma obra primeiro.</div>;

  const toggle = (id: string) => setExpanded(prev => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  const totalTarefas = tarefas.length;
  const concluidas = tarefas.filter(t => t.status === 'CONCLUIDA').length;
  const progressoGeral = totalTarefas > 0 ? Math.round((concluidas / totalTarefas) * 100) : 0;

  const fasesConcluidas = fases.filter(f => f.status === 'CONCLUIDA').length;
  const faseAtual = fases.find(f => f.status === 'EM_ANDAMENTO') ?? fases.find(f => f.status !== 'CONCLUIDA');

  return (
    <div className="flex flex-col h-full">
      <div className="sticky top-0 bg-surface-900 border-b border-surface-700 p-3 z-10">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-base font-bold text-white">Cronograma</h1>
            <p className="text-xs text-surface-400">{fases.length} fases | Inicio: 25/04/2025 | Entrega: 25/01/2026</p>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-primary-400">{progressoGeral}%</div>
            <div className="text-xs text-surface-500">concluido</div>
          </div>
        </div>
        <div className="progress-bar">
          <div className="progress-fill bg-primary-500" style={{ width: `${progressoGeral}%` }} />
        </div>
        <div className="flex justify-between text-xs text-surface-500 mt-1">
          <span>{fasesConcluidas} fases concluidas</span>
          <span>{faseAtual ? `Fase atual: ${faseAtual.nome}` : 'Concluido'}</span>
        </div>
      </div>

      <div className="overflow-y-auto flex-1 p-4 pb-20 lg:pb-6 space-y-2">
        {fases.map(fase => {
          const faseTarefas = tarefas.filter(t => t.faseId === fase.id).sort((a, b) => a.prioridade - b.prioridade);
          const isOpen = expanded.has(fase.id);
          const st = statusConfig[fase.status] ?? statusConfig.NAO_INICIADA;
          const StIcon = st.icon;
          const faseConcluidas = faseTarefas.filter(t => t.status === 'CONCLUIDA').length;
          const faseProgressoPct = faseTarefas.length > 0 ? Math.round((faseConcluidas / faseTarefas.length) * 100) : 0;
          return (
            <div key={fase.id} className="card p-0 overflow-hidden">
              <button
                onClick={() => toggle(fase.id)}
                className="w-full flex items-center gap-3 p-4 hover:bg-surface-700 transition-colors"
              >
                <div className="w-8 h-8 bg-surface-700 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-surface-300">
                  {fase.ordem}
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white">{fase.nome}</span>
                    <StIcon size={12} className={st.color} />
                  </div>
                  <div className="flex items-center gap-2 text-xs text-surface-500 mt-0.5">
                    <span>{fmtDate(fase.inicioPrevisto)} - {fmtDate(fase.fimPrevisto)}</span>
                    <span>|</span>
                    <span>{faseTarefas.length} tarefas</span>
                    {faseProgressoPct > 0 && <span className="text-primary-400">{faseProgressoPct}%</span>}
                  </div>
                </div>
                {isOpen ? <ChevronUp size={16} className="text-surface-400 flex-shrink-0" /> : <ChevronDown size={16} className="text-surface-400 flex-shrink-0" />}
              </button>

              {isOpen && (
                <div className="border-t border-surface-700 divide-y divide-surface-700">
                  {faseTarefas.map(t => {
                    const tSt = statusConfig[t.status] ?? statusConfig.NAO_INICIADA;
                    const TIcon = tSt.icon;
                    return (
                      <div key={t.id} className="flex items-start gap-3 px-4 py-3">
                        <TIcon size={14} className={`${tSt.color} mt-0.5 flex-shrink-0`} />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm text-surface-100">{t.titulo}</div>
                          <div className="flex items-center gap-2 text-xs text-surface-500 mt-0.5">
                            <span>{fmtDate(t.inicioPrevisto)} - {fmtDate(t.fimPrevisto)}</span>
                            <span>({t.duracaoPrevistaDias}d)</span>
                            {t.progressoPercent !== undefined && t.progressoPercent > 0 && (
                              <span className="text-primary-400">{t.progressoPercent}%</span>
                            )}
                          </div>
                          {t.progressoPercent !== undefined && t.progressoPercent > 0 && t.progressoPercent < 100 && (
                            <div className="progress-bar mt-1.5" style={{ height: '3px' }}>
                              <div className="progress-fill bg-blue-500 h-full" style={{ width: `${t.progressoPercent}%` }} />
                            </div>
                          )}
                        </div>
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
