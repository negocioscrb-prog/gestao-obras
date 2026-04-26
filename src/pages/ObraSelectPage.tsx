import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useObra } from '../contexts/ObraContext';
import { Building2, MapPin, ChevronRight, HardHat, LogOut, Plus } from 'lucide-react';
import type { Obra } from '../types';

function statusLabel(s: string) {
  const map: Record<string, { label: string; cls: string }> = {
    EM_ANDAMENTO: { label: 'Em Andamento', cls: 'chip-em-andamento' },
    PLANEJAMENTO: { label: 'Planejamento', cls: 'chip-planejamento' },
    CONCLUIDA: { label: 'Concluida', cls: 'chip-concluida' },
    PAUSADA: { label: 'Pausada', cls: 'chip-nao-iniciada' },
    CANCELADA: { label: 'Cancelada', cls: 'chip-nao-iniciada' },
  };
  return map[s] ?? { label: s, cls: 'chip-nao-iniciada' };
}

export default function ObraSelectPage() {
  const { user, logout } = useAuth();
  const { obras, isLoading, selectObra } = useObra();
  const navigate = useNavigate();

  const handleSelect = (obra: Obra) => {
    selectObra(obra);
    navigate('/dashboard');
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-surface-950">
      {/* Header */}
      <div className="bg-surface-900 border-b border-surface-700 px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-700 rounded-lg flex items-center justify-center">
              <HardHat size={16} className="text-white" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Gestao de Obras</div>
              <div className="text-xs text-surface-400">{user?.nome}</div>
            </div>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-1 text-surface-400 hover:text-red-400 text-sm transition-colors">
            <LogOut size={14} />
            <span className="hidden sm:inline">Sair</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-white">Minhas Obras</h1>
            <p className="text-surface-400 text-sm">Selecione uma obra para acessar</p>
          </div>
          <button className="btn-secondary flex items-center gap-1.5 text-sm">
            <Plus size={14} />
            Nova Obra
          </button>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-10">
            <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="space-y-3">
            {obras.map(obra => {
              const st = statusLabel(obra.status);
              return (
                <button key={obra.id} onClick={() => handleSelect(obra)} className="w-full text-left">
                  <div className="card hover:bg-surface-700 active:bg-surface-900 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 bg-primary-900/50 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Building2 size={22} className="text-primary-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <div>
                            <span className="text-xs text-surface-400 font-mono">{obra.codigo}</span>
                            <h3 className="text-base font-semibold text-white leading-tight">{obra.nome}</h3>
                          </div>
                          <span className={st.cls}>{st.label}</span>
                        </div>
                        {obra.cidade && (
                          <div className="flex items-center gap-1 text-xs text-surface-400">
                            <MapPin size={10} />
                            <span>{obra.cidade}, {obra.estado}</span>
                          </div>
                        )}
                        {obra.areaConstruidaAprovadaM2 && (
                          <div className="text-xs text-surface-500 mt-0.5">
                            {obra.areaConstruidaAprovadaM2} m2 construidos | Terreno: {obra.areaTerrenoM2} m2
                          </div>
                        )}
                      </div>
                      <ChevronRight size={16} className="text-surface-500 mt-1 flex-shrink-0" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
