import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useObra } from '../contexts/ObraContext';
import { getAll } from '../db/database';
import type { FaseCronograma, TarefaCronograma, Ocorrencia, Pendencia, DiarioObra } from '../types';
import { Calendar, AlertTriangle, Clock, BookOpen, ChevronRight, Building2, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';

function statusColor(s: string) {
  if (s === 'CONCLUIDA') return 'bg-green-500';
  if (s === 'EM_ANDAMENTO') return 'bg-blue-500';
  if (s === 'ATRASADA') return 'bg-red-500';
  return 'bg-surface-600';
}

export default function DashboardPage() {
  const { selectedObra } = useObra();
  const navigate = useNavigate();
  const [fases, setFases] = useState<FaseCronograma[]>([]);
  const [tarefas, setTarefas] = useState<TarefaCronograma[]>([]);
  const [ocorrencias, setOcorrencias] = useState<Ocorrencia[]>([]);
  const [pendencias, setPendencias] = useState<Pendencia[]>([]);
  const [diarios, setDiarios] = useState<DiarioObra[]>([]);

  useEffect(() => {
    if (!selectedObra) return;
    Promise.all([
      getAll<FaseCronograma>('fasesCronograma'),
      getAll<TarefaCronograma>('tarefasCronograma'),
      getAll<Ocorrencia>('ocorrencias'),
      getAll<Pendencia>('pendencias'),
      getAll<DiarioObra>('diarios'),
    ]).then(([f, t, o, p, d]) => {
      const id = selectedObra.id;
      setFases(f.filter(x => x.obraId === id).sort((a, b) => a.ordem - b.ordem));
      setTarefas(t.filter(x => x.obraId === id));
      setOcorrencias(o.filter(x => x.obraId === id));
      setPendencias(p.filter(x => x.obraId === id));
      setDiarios(d.filter(x => x.obraId === id).sort((a, b) => b.dataReferencia - a.dataReferencia));
    });
  }, [selectedObra]);

  if (!selectedObra) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <Building2 size={40} className="text-surface-600" />
        <p className="text-surface-400">Nenhuma obra selecionada</p>
        <button onClick={() => navigate('/obras')} className="btn-primary">Selecionar Obra</button>
      </div>
    );
  }

  const totalTarefas = tarefas.length;
  const concluidas = tarefas.filter(t => t.status === 'CONCLUIDA').length;
  const emAndamento = tarefas.filter(t => t.status === 'EM_ANDAMENTO').length;
  const progressoGeral = totalTarefas > 0 ? Math.round((concluidas / totalTarefas) * 100) : 0;
  const faseAtual = fases.find(f => f.status === 'EM_ANDAMENTO') ?? fases.find(f => f.status !== 'CONCLUIDA');
  const ocAbertas = ocorrencias.filter(o => o.status !== 'RESOLVIDA' && o.status !== 'CANCELADA').length;
  const pendAbertas = pendencias.filter(p => p.status === 'ABERTA' || p.status === 'EM_ANDAMENTO').length;

  return (
    <div className="p-4 pb-20 lg:pb-6 space-y-4">
      {/* Obra info */}
      <div className="card">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 bg-primary-900/50 rounded-xl flex items-center justify-center flex-shrink-0">
            <Building2 size={22} className="text-primary-400" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs text-surface-400">{selectedObra.codigo} | {selectedObra.cidade}, {selectedObra.estado}</div>
            <h1 className="text-lg font-bold text-white leading-tight">{selectedObra.nome}</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="chip-em-andamento">{selectedObra.status.replace('_', ' ')}</span>
              {selectedObra.padraoConstrutivo && <span className="tag">{selectedObra.padraoConstrutivo}</span>}
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-4">
          <div className="flex justify-between text-xs text-surface-400 mb-1.5">
            <span>Progresso Geral</span>
            <span className="font-semibold text-white">{progressoGeral}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill bg-primary-500" style={{ width: `${progressoGeral}%` }} />
          </div>
          <div className="flex justify-between text-xs text-surface-500 mt-1">
            <span>{concluidas} concluidas</span>
            <span>{totalTarefas} total</span>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary-400">{fases.filter(f => f.status === 'CONCLUIDA').length}</div>
          <div className="text-xs text-surface-400 mt-0.5">Fases Concluidas</div>
          <div className="text-xs text-surface-500">de {fases.length} total</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-400">{emAndamento}</div>
          <div className="text-xs text-surface-400 mt-0.5">Em Andamento</div>
          <div className="text-xs text-surface-500">tarefas ativas</div>
        </div>
        <div className="card text-center cursor-pointer" onClick={() => navigate('/diario')}>
          <div className="text-2xl font-bold text-yellow-400">{ocAbertas}</div>
          <div className="text-xs text-surface-400 mt-0.5">Ocorrencias</div>
          <div className="text-xs text-surface-500">em aberto</div>
        </div>
        <div className="card text-center cursor-pointer" onClick={() => navigate('/diario')}>
          <div className="text-2xl font-bold text-orange-400">{pendAbertas}</div>
          <div className="text-xs text-surface-400 mt-0.5">Pendencias</div>
          <div className="text-xs text-surface-500">em aberto</div>
        </div>
      </div>

      {/* Fase atual */}
      {faseAtual && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold text-surface-300">Fase Atual</h2>
            <button onClick={() => navigate('/cronograma')} className="text-xs text-primary-400 flex items-center gap-1">
              Ver cronograma <ChevronRight size={12} />
            </button>
          </div>
          <div className="card">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Calendar size={14} className="text-blue-400" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-white">{faseAtual.nome}</div>
                <div className="text-xs text-surface-400">
                  Fase {faseAtual.ordem} de {fases.length}
                </div>
              </div>
              <span className={`chip-${faseAtual.status === 'EM_ANDAMENTO' ? 'em-andamento' : 'nao-iniciada'}`}>
                {faseAtual.status.replace('_', ' ')}
              </span>
            </div>
            {/* Tarefas da fase */}
            <div className="mt-3 space-y-2">
              {tarefas.filter(t => t.faseId === faseAtual.id).slice(0, 3).map(t => (
                <div key={t.id} className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${statusColor(t.status)}`} />
                  <span className="text-xs text-surface-300 truncate flex-1">{t.titulo}</span>
                  {t.progressoPercent !== undefined && t.progressoPercent > 0 && (
                    <span className="text-xs text-surface-500">{t.progressoPercent}%</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Info da obra */}
      <div>
        <h2 className="text-sm font-semibold text-surface-300 mb-2">Dados da Obra</h2>
        <div className="card">
          <div className="grid grid-cols-2 gap-3">
            {selectedObra.areaTerrenoM2 && (
              <div>
                <div className="text-xs text-surface-500">Area do Terreno</div>
                <div className="text-sm font-medium text-white">{selectedObra.areaTerrenoM2} m2</div>
              </div>
            )}
            {selectedObra.areaConstruidaAprovadaM2 && (
              <div>
                <div className="text-xs text-surface-500">Area Construida</div>
                <div className="text-sm font-medium text-white">{selectedObra.areaConstruidaAprovadaM2} m2</div>
              </div>
            )}
            {selectedObra.taxaOcupacaoPercent && (
              <div>
                <div className="text-xs text-surface-500">Taxa de Ocupacao</div>
                <div className="text-sm font-medium text-white">{selectedObra.taxaOcupacaoPercent}%</div>
              </div>
            )}
            {selectedObra.numeroPavimentos && (
              <div>
                <div className="text-xs text-surface-500">Pavimentos</div>
                <div className="text-sm font-medium text-white">{selectedObra.numeroPavimentos}</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Ultimo diario */}
      {diarios.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold text-surface-300">Ultimo Diario</h2>
            <button onClick={() => navigate('/diario')} className="text-xs text-primary-400 flex items-center gap-1">
              Ver diarios <ChevronRight size={12} />
            </button>
          </div>
          <div className="card cursor-pointer" onClick={() => navigate('/diario')}>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-yellow-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <BookOpen size={14} className="text-yellow-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-surface-400">
                  {format(new Date(diarios[0].dataReferencia), 'dd/MM/yyyy')} | {diarios[0].maoDeObraTotal} operarios
                </div>
                <p className="text-sm text-surface-200 line-clamp-2 mt-0.5">{diarios[0].resumoExecutado}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick actions */}
      <div>
        <h2 className="text-sm font-semibold text-surface-300 mb-2">Acesso Rapido</h2>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Quantitativos', path: '/quantitativos', icon: TrendingUp, color: 'text-green-400 bg-green-500/10' },
            { label: 'Modelos', path: '/modelos', icon: Clock, color: 'text-purple-400 bg-purple-500/10' },
            { label: 'Diario', path: '/diario', icon: BookOpen, color: 'text-yellow-400 bg-yellow-500/10' },
            { label: 'Cameras', path: '/cameras', icon: AlertTriangle, color: 'text-red-400 bg-red-500/10' },
          ].map(item => (
            <button key={item.path} onClick={() => navigate(item.path)} className="card hover:bg-surface-700 transition-colors text-left">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 ${item.color}`}>
                <item.icon size={16} />
              </div>
              <div className="text-sm font-medium text-white">{item.label}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
