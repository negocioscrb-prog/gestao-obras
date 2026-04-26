import React, { useState, useEffect } from 'react';
import { useObra } from '../contexts/ObraContext';
import { getAll } from '../db/database';
import type { DiarioObra, AtividadeDiaria, ClimaPeriodo, Ocorrencia, Pendencia } from '../types';
import { BookOpen, Sun, Cloud, CloudRain, Wind, CheckCircle, AlertCircle, AlertTriangle, Clock, Plus, Users } from 'lucide-react';
import { format } from 'date-fns';

type Section = 'diarios' | 'ocorrencias' | 'pendencias';

const climaIcon: Record<string, React.ReactNode> = {
  SOL: <Sun size={14} className="text-yellow-400" />,
  NUBLADO: <Cloud size={14} className="text-surface-400" />,
  CHUVA: <CloudRain size={14} className="text-blue-400" />,
  VENTO: <Wind size={14} className="text-surface-300" />,
  NEBLINA: <Cloud size={14} className="text-surface-500" />,
};

export default function DiarioPage() {
  const { selectedObra } = useObra();
  const [diarios, setDiarios] = useState<DiarioObra[]>([]);
  const [atividades, setAtividades] = useState<AtividadeDiaria[]>([]);
  const [climaPeriodos, setClimaPeriodos] = useState<ClimaPeriodo[]>([]);
  const [ocorrencias, setOcorrencias] = useState<Ocorrencia[]>([]);
  const [pendencias, setPendencias] = useState<Pendencia[]>([]);
  const [section, setSection] = useState<Section>('diarios');
  const [expandedDiario, setExpandedDiario] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedObra) return;
    const id = selectedObra.id;
    Promise.all([
      getAll<DiarioObra>('diarios'),
      getAll<AtividadeDiaria>('atividades'),
      getAll<ClimaPeriodo>('climaPeriodos'),
      getAll<Ocorrencia>('ocorrencias'),
      getAll<Pendencia>('pendencias'),
    ]).then(([d, a, c, o, p]) => {
      const filteredDiarios = d.filter(x => x.obraId === id).sort((a, b) => b.dataReferencia - a.dataReferencia);
      setDiarios(filteredDiarios);
      setAtividades(a);
      setClimaPeriodos(c);
      setOcorrencias(o.filter(x => x.obraId === id));
      setPendencias(p.filter(x => x.obraId === id));
      if (filteredDiarios.length > 0) setExpandedDiario(filteredDiarios[0].id);
    });
  }, [selectedObra]);

  if (!selectedObra) return <div className="p-4 text-surface-400">Selecione uma obra primeiro.</div>;

  const sections = [
    { id: 'diarios' as Section, label: 'Diarios', count: diarios.length },
    { id: 'ocorrencias' as Section, label: 'Ocorrencias', count: ocorrencias.filter(o => o.status !== 'RESOLVIDA').length },
    { id: 'pendencias' as Section, label: 'Pendencias', count: pendencias.filter(p => p.status === 'ABERTA').length },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="sticky top-0 bg-surface-900 border-b border-surface-700 z-10">
        <div className="flex border-b border-surface-700">
          {sections.map(s => (
            <button
              key={s.id}
              onClick={() => setSection(s.id)}
              className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                section === s.id ? 'border-primary-500 text-primary-400' : 'border-transparent text-surface-400 hover:text-white'
              }`}
            >
              {s.label}
              {s.count > 0 && (
                <span className={`text-xs rounded-full px-1.5 py-0.5 ${section === s.id ? 'bg-primary-500/20 text-primary-300' : 'bg-surface-700 text-surface-400'}`}>
                  {s.count}
                </span>
              )}
            </button>
          ))}
          <div className="flex-1" />
          <button className="flex items-center gap-1 px-3 py-3 text-xs text-primary-400 hover:text-primary-300">
            <Plus size={14} />
            Novo
          </button>
        </div>
      </div>

      <div className="overflow-y-auto flex-1 p-4 pb-20 lg:pb-6 space-y-3">
        {section === 'diarios' && (
          diarios.map(d => {
            const isOpen = expandedDiario === d.id;
            const dAtv = atividades.filter(a => a.diarioId === d.id);
            const dClima = climaPeriodos.filter(c => c.diarioId === d.id);
            return (
              <div key={d.id} className="card p-0 overflow-hidden">
                <button
                  onClick={() => setExpandedDiario(isOpen ? null : d.id)}
                  className="w-full flex items-start gap-3 p-4 hover:bg-surface-700 transition-colors"
                >
                  <div className="w-10 h-10 bg-yellow-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <BookOpen size={16} className="text-yellow-400" />
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">
                        {format(new Date(d.dataReferencia), "dd/MM/yyyy")}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-surface-400 mt-0.5">
                      <span className="flex items-center gap-1"><Users size={10} /> {d.maoDeObraTotal} operarios</span>
                      {d.climaResumo && <span>{d.climaResumo}</span>}
                    </div>
                    <p className="text-xs text-surface-300 mt-1 line-clamp-2">{d.resumoExecutado}</p>
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-surface-700 p-4 space-y-3">
                    {/* Clima */}
                    {dClima.length > 0 && (
                      <div>
                        <div className="text-xs font-medium text-surface-400 mb-2">Clima</div>
                        <div className="flex gap-4">
                          {dClima.map(c => (
                            <div key={c.id} className="flex items-center gap-1.5">
                              {climaIcon[c.condicao]}
                              <div>
                                <div className="text-xs text-surface-500">{c.periodo}</div>
                                <div className="text-xs text-surface-200">{c.condicao}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Resumo */}
                    <div>
                      <div className="text-xs font-medium text-surface-400 mb-1">Resumo Executado</div>
                      <p className="text-sm text-surface-200">{d.resumoExecutado}</p>
                    </div>

                    {/* Atividades */}
                    {dAtv.length > 0 && (
                      <div>
                        <div className="text-xs font-medium text-surface-400 mb-2">Atividades ({dAtv.length})</div>
                        <div className="space-y-1.5">
                          {dAtv.map(a => (
                            <div key={a.id} className="flex items-start gap-2">
                              <CheckCircle size={12} className="text-green-400 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-surface-200">{a.descricao}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Impedimentos */}
                    {d.impedimentos && (
                      <div>
                        <div className="text-xs font-medium text-surface-400 mb-1">Impedimentos</div>
                        <div className="flex items-start gap-2 bg-red-900/10 border border-red-800/30 rounded-xl p-2.5">
                          <AlertCircle size={12} className="text-red-400 mt-0.5 flex-shrink-0" />
                          <p className="text-sm text-surface-200">{d.impedimentos}</p>
                        </div>
                      </div>
                    )}

                    {/* Observacoes */}
                    {d.observacoesGerais && (
                      <div>
                        <div className="text-xs font-medium text-surface-400 mb-1">Observacoes Gerais</div>
                        <p className="text-sm text-surface-300">{d.observacoesGerais}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}

        {section === 'ocorrencias' && (
          ocorrencias.map(o => (
            <div key={o.id} className="card">
              <div className="flex items-start gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  o.criticidade === 'ALTA' || o.criticidade === 'CRITICA' ? 'bg-red-500/20' : 'bg-yellow-500/20'
                }`}>
                  <AlertTriangle size={16} className={o.criticidade === 'ALTA' || o.criticidade === 'CRITICA' ? 'text-red-400' : 'text-yellow-400'} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-white leading-tight">{o.titulo}</h3>
                    <span className={`chip-${o.criticidade === 'ALTA' ? 'alta' : o.criticidade === 'MEDIA' ? 'media' : 'baixa'} flex-shrink-0`}>
                      {o.criticidade}
                    </span>
                  </div>
                  <p className="text-xs text-surface-300 mt-1">{o.descricao}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="tag">{o.tipo}</span>
                    <span className={`badge text-xs ${o.status === 'EM_TRATAMENTO' ? 'bg-yellow-500/20 text-yellow-400' : o.status === 'RESOLVIDA' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                      {o.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}

        {section === 'pendencias' && (
          pendencias.map(p => (
            <div key={p.id} className="card">
              <div className="flex items-start gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  p.prioridade === 'ALTA' ? 'bg-orange-500/20' : 'bg-surface-700'
                }`}>
                  <Clock size={16} className={p.prioridade === 'ALTA' ? 'text-orange-400' : 'text-surface-400'} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-white leading-tight">{p.titulo}</h3>
                    <span className={`chip-${p.prioridade === 'ALTA' ? 'alta' : p.prioridade === 'MEDIA' ? 'media' : 'baixa'} flex-shrink-0`}>
                      {p.prioridade}
                    </span>
                  </div>
                  <p className="text-xs text-surface-300 mt-1">{p.descricao}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className={`badge text-xs ${p.status === 'ABERTA' ? 'bg-red-500/20 text-red-400' : p.status === 'EM_ANDAMENTO' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-green-500/20 text-green-400'}`}>
                      {p.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}

        {section === 'diarios' && diarios.length === 0 && (
          <div className="text-center py-10 text-surface-400">
            <BookOpen size={32} className="mx-auto mb-2 opacity-50" />
            <p>Nenhum diario registrado</p>
          </div>
        )}
      </div>
    </div>
  );
}

