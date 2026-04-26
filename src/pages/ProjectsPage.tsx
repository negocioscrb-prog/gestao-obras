import React, { useState, useEffect } from 'react';
import { useObra } from '../contexts/ObraContext';
import { getAll } from '../db/database';
import type { Ambiente, EquipeObra, Pessoa, ProjetoArquivo, RenderImagem } from '../types';
import { Home, Users, FileText, Image, MapPin, Building2, Maximize2 } from 'lucide-react';

type Tab = 'obra' | 'equipe' | 'documentos' | 'galeria';

export default function ProjectsPage() {
  const { selectedObra } = useObra();
  const [tab, setTab] = useState<Tab>('obra');
  const [ambientes, setAmbientes] = useState<Ambiente[]>([]);
  const [equipe, setEquipe] = useState<(EquipeObra & { pessoa?: Pessoa })[]>([]);
  const [documentos, setDocumentos] = useState<ProjetoArquivo[]>([]);
  const [renders, setRenders] = useState<RenderImagem[]>([]);

  useEffect(() => {
    if (!selectedObra) return;
    const id = selectedObra.id;
    Promise.all([
      getAll<Ambiente>('ambientes'),
      getAll<EquipeObra>('equipe'),
      getAll<Pessoa>('pessoas'),
      getAll<ProjetoArquivo>('documentos'),
      getAll<RenderImagem>('renders'),
    ]).then(([a, e, p, d, r]) => {
      setAmbientes(a.filter(x => x.obraId === id).sort((x, y) => y.areaM2 - x.areaM2));
      const equipeMapped = e.filter(x => x.obraId === id).sort((x, y) => x.ordem - y.ordem).map(eq => ({
        ...eq, pessoa: p.find(ps => ps.id === eq.pessoaId)
      }));
      setEquipe(equipeMapped);
      setDocumentos(d.filter(x => x.obraId === id));
      setRenders(r.filter(x => x.obraId === id).sort((x, y) => x.ordem - y.ordem));
    });
  }, [selectedObra]);

  if (!selectedObra) {
    return <div className="p-4 text-surface-400">Selecione uma obra primeiro.</div>;
  }

  const tabs = [
    { id: 'obra' as Tab, label: 'Detalhes', icon: Home },
    { id: 'equipe' as Tab, label: 'Equipe', icon: Users },
    { id: 'documentos' as Tab, label: 'Documentos', icon: FileText },
    { id: 'galeria' as Tab, label: 'Galeria', icon: Image },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Tabs */}
      <div className="flex border-b border-surface-700 bg-surface-900 sticky top-0 z-10 overflow-x-auto">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors flex-shrink-0 ${
              tab === t.id
                ? 'border-primary-500 text-primary-400'
                : 'border-transparent text-surface-400 hover:text-white'
            }`}
          >
            <t.icon size={14} />
            {t.label}
          </button>
        ))}
      </div>

      <div className="overflow-y-auto flex-1 p-4 pb-20 lg:pb-6 space-y-4">

        {/* OBRA TAB */}
        {tab === 'obra' && (
          <>
            <div className="card">
              <div className="flex items-center gap-2 mb-3">
                <Building2 size={16} className="text-primary-400" />
                <h2 className="text-sm font-semibold text-white">Informacoes Gerais</h2>
              </div>
              <div className="space-y-3">
                <InfoRow label="Nome" value={selectedObra.nome} />
                <InfoRow label="Codigo" value={selectedObra.codigo} />
                <InfoRow label="Tipologia" value={selectedObra.tipologia} />
                <InfoRow label="Padrao Construtivo" value={selectedObra.padraoConstrutivo} />
                <InfoRow label="Pavimentos" value={selectedObra.numeroPavimentos?.toString()} />
                {selectedObra.descricao && <InfoRow label="Descricao" value={selectedObra.descricao} />}
              </div>
            </div>
            <div className="card">
              <div className="flex items-center gap-2 mb-3">
                <MapPin size={16} className="text-primary-400" />
                <h2 className="text-sm font-semibold text-white">Localizacao</h2>
              </div>
              <div className="space-y-3">
                <InfoRow label="Logradouro" value={selectedObra.logradouro} />
                {selectedObra.condominio && <InfoRow label="Condominio" value={selectedObra.condominio} />}
                {selectedObra.quadra && <InfoRow label="Quadra/Lote" value={`Quadra ${selectedObra.quadra} | Lote ${selectedObra.lote}`} />}
                <InfoRow label="Bairro" value={selectedObra.bairro} />
                <InfoRow label="Cidade/Estado" value={`${selectedObra.cidade} - ${selectedObra.estado}`} />
              </div>
            </div>
            <div className="card">
              <div className="flex items-center gap-2 mb-3">
                <Maximize2 size={16} className="text-primary-400" />
                <h2 className="text-sm font-semibold text-white">Areas e Indices</h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {selectedObra.areaTerrenoM2 && <MetricCard label="Area Terreno" value={`${selectedObra.areaTerrenoM2} m2`} />}
                {selectedObra.areaConstruidaAprovadaM2 && <MetricCard label="Area Construida" value={`${selectedObra.areaConstruidaAprovadaM2} m2`} />}
                {selectedObra.taxaOcupacaoPercent && <MetricCard label="Taxa Ocupacao" value={`${selectedObra.taxaOcupacaoPercent}%`} sub={`Max ${selectedObra.taxaOcupacaoPermitidaPercent}%`} />}
                {selectedObra.indiceAproveitamento && <MetricCard label="Ind. Aproveit." value={selectedObra.indiceAproveitamento.toFixed(2)} sub={`Max ${selectedObra.indiceAproveitamentoPermitido}`} />}
              </div>
            </div>
            <div className="card">
              <div className="flex items-center gap-2 mb-3">
                <Home size={16} className="text-primary-400" />
                <h2 className="text-sm font-semibold text-white">Ambientes ({ambientes.length})</h2>
              </div>
              <div className="space-y-2">
                {ambientes.map(a => (
                  <div key={a.id} className="flex items-center justify-between py-2 border-b border-surface-700 last:border-0">
                    <div>
                      <div className="text-sm text-white">{a.nome}</div>
                      <div className="text-xs text-surface-400">{a.tipo} | {a.pavimento}</div>
                    </div>
                    <span className="text-sm font-medium text-primary-300">{a.areaM2.toFixed(2)} m2</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* EQUIPE TAB */}
        {tab === 'equipe' && (
          <div className="space-y-3">
            {equipe.map(m => (
              <div key={m.id} className="card">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-primary-800 rounded-full flex items-center justify-center text-sm font-bold text-primary-200 flex-shrink-0">
                    {m.pessoa?.nome.charAt(0) ?? '?'}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-semibold text-white">{m.pessoa?.nome ?? m.pessoaId}</h3>
                      {m.principal && <span className="badge bg-primary-500/20 text-primary-300 border border-primary-500/30 text-xs">Principal</span>}
                    </div>
                    <p className="text-xs text-surface-300 mt-0.5">{m.funcaoDescricao}</p>
                    {m.pessoa?.empresa && <p className="text-xs text-surface-500">{m.pessoa.empresa}</p>}
                    {m.pessoa?.registroProfissional && (
                      <span className="text-xs text-surface-500 font-mono">{m.pessoa.registroProfissional}</span>
                    )}
                    {m.pessoa?.email && <p className="text-xs text-primary-400 mt-0.5">{m.pessoa.email}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* DOCUMENTOS TAB */}
        {tab === 'documentos' && (
          <div className="space-y-3">
            {documentos.map(doc => (
              <div key={doc.id} className="card">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-red-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileText size={18} className="text-red-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-medium text-white leading-tight">{doc.titulo}</h3>
                      <span className="badge bg-green-500/20 text-green-400 border border-green-500/30 text-xs flex-shrink-0">Rev.{doc.revisao}</span>
                    </div>
                    <p className="text-xs text-surface-400 mt-1">{doc.descricao}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="tag">{doc.disciplina}</span>
                      <span className="tag">{doc.status}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* GALERIA TAB */}
        {tab === 'galeria' && (
          <div className="space-y-3">
            {renders.map(r => (
              <div key={r.id} className="card">
                <div className="w-full h-40 bg-surface-700 rounded-xl flex items-center justify-center mb-3">
                  <div className="text-center">
                    <Image size={32} className="text-surface-500 mx-auto mb-2" />
                    <p className="text-xs text-surface-500">Render nao disponivel</p>
                    <p className="text-xs text-surface-600">(use app Android para visualizar)</p>
                  </div>
                </div>
                <h3 className="text-sm font-medium text-white">{r.titulo}</h3>
                <p className="text-xs text-surface-400 mt-0.5">{r.descricao}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value?: string | null }) {
  if (!value) return null;
  return (
    <div>
      <div className="text-xs text-surface-500">{label}</div>
      <div className="text-sm text-white mt-0.5">{value}</div>
    </div>
  );
}

function MetricCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="bg-surface-700/50 rounded-xl p-3">
      <div className="text-xs text-surface-400">{label}</div>
      <div className="text-base font-bold text-white mt-1">{value}</div>
      {sub && <div className="text-xs text-surface-500">{sub}</div>}
    </div>
  );
}
