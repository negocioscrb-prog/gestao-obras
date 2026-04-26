import React, { useState, useEffect } from 'react';
import { useObra } from '../contexts/ObraContext';
import { getAll } from '../db/database';
import type { CameraObra } from '../types';
import { Camera, Wifi, WifiOff, ExternalLink, Settings, Eye, MapPin } from 'lucide-react';

export default function CamerasPage() {
  const { selectedObra } = useObra();
  const [cameras, setCameras] = useState<CameraObra[]>([]);
  const [selectedCam, setSelectedCam] = useState<CameraObra | null>(null);

  useEffect(() => {
    if (!selectedObra) return;
    getAll<CameraObra>('cameras').then(list => {
      const filtered = list.filter(c => c.obraId === selectedObra.id);
      setCameras(filtered);
      if (filtered.length > 0) setSelectedCam(filtered[0]);
    });
  }, [selectedObra]);

  if (!selectedObra) return <div className="p-4 text-surface-400">Selecione uma obra primeiro.</div>;

  const rtspUrl = (c: CameraObra) =>
    `rtsp://${c.ipOuHost}:${c.porta}${c.rtspPath ?? ''}`;

  return (
    <div className="flex flex-col h-full">
      <div className="sticky top-0 bg-surface-900 border-b border-surface-700 p-3 z-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-base font-bold text-white">Cameras IP</h1>
            <p className="text-xs text-surface-400">DVR Intelbras MHDX 1104-C | {cameras.length} cameras</p>
          </div>
          <div className="w-8 h-8 bg-red-500/20 rounded-lg flex items-center justify-center">
            <Camera size={16} className="text-red-400" />
          </div>
        </div>
      </div>

      <div className="overflow-y-auto flex-1 p-4 pb-20 lg:pb-6">
        {/* Preview area */}
        {selectedCam && (
          <div className="card mb-4">
            <div className="w-full aspect-video bg-surface-900 rounded-xl border border-surface-600 flex flex-col items-center justify-center mb-3 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-surface-900/0 to-surface-950/80" />
              <Camera size={48} className="text-surface-600 mb-3" />
              <p className="text-surface-400 text-sm font-medium relative z-10">{selectedCam.nome}</p>
              <p className="text-surface-500 text-xs mt-1 relative z-10">Stream RTSP nao disponivel no navegador</p>
              <p className="text-surface-600 text-xs mt-0.5 relative z-10 text-center px-4">
                Use o app Android + Intelbras iSIC Lite para visualizacao ao vivo
              </p>

              {/* Live indicator */}
              <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-surface-800/80 rounded-full px-2 py-1">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="text-xs text-surface-300">OFFLINE</span>
              </div>

              {/* Canal badge */}
              <div className="absolute top-3 right-3 bg-surface-800/80 rounded-full px-2 py-1">
                <span className="text-xs text-surface-300">CH{selectedCam.canal}</span>
              </div>
            </div>

            {/* Camera info */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">{selectedCam.nome}</h3>
                {selectedCam.ativa ? (
                  <span className="flex items-center gap-1 text-xs text-green-400"><Wifi size={12} /> Configurada</span>
                ) : (
                  <span className="flex items-center gap-1 text-xs text-surface-500"><WifiOff size={12} /> Inativa</span>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-surface-700/50 rounded-lg p-2">
                  <div className="text-surface-500">Fabricante</div>
                  <div className="text-surface-200">{selectedCam.fabricante}</div>
                </div>
                <div className="bg-surface-700/50 rounded-lg p-2">
                  <div className="text-surface-500">Modelo</div>
                  <div className="text-surface-200">{selectedCam.modelo}</div>
                </div>
                <div className="bg-surface-700/50 rounded-lg p-2">
                  <div className="text-surface-500">IP / Host</div>
                  <div className="text-surface-200 font-mono">{selectedCam.ipOuHost}:{selectedCam.porta}</div>
                </div>
                <div className="bg-surface-700/50 rounded-lg p-2">
                  <div className="text-surface-500">Protocolo</div>
                  <div className="text-surface-200">{selectedCam.tipoIntegracao}</div>
                </div>
              </div>
              <div className="bg-surface-700/50 rounded-lg p-2 text-xs">
                <div className="text-surface-500 mb-1">URL RTSP</div>
                <div className="text-primary-300 font-mono break-all">{rtspUrl(selectedCam)}</div>
              </div>
            </div>
          </div>
        )}

        {/* Camera list */}
        <h2 className="text-xs font-semibold uppercase tracking-wider text-surface-400 mb-2">Todas as Cameras</h2>
        <div className="space-y-2">
          {cameras.map(cam => (
            <button
              key={cam.id}
              onClick={() => setSelectedCam(cam)}
              className={`w-full text-left list-item ${selectedCam?.id === cam.id ? 'bg-surface-700 ring-1 ring-primary-500/50' : ''}`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cam.ativa ? 'bg-red-500/20' : 'bg-surface-700'}`}>
                <Camera size={18} className={cam.ativa ? 'text-red-400' : 'text-surface-500'} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-white truncate">{cam.nome}</div>
                <div className="flex items-center gap-2 text-xs text-surface-400">
                  <MapPin size={10} />
                  <span>{cam.localInstalacao}</span>
                  <span>|</span>
                  <span className="font-mono">CH{cam.canal}</span>
                </div>
              </div>
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${cam.ativa ? 'bg-green-400' : 'bg-surface-600'}`} />
            </button>
          ))}
        </div>

        {/* Info card */}
        <div className="mt-4 bg-blue-900/20 border border-blue-800/30 rounded-xl p-3">
          <div className="flex items-start gap-2">
            <Eye size={14} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-medium text-blue-400 mb-1">Visualizacao de cameras</p>
              <p className="text-xs text-surface-300">
                O protocolo RTSP nao e suportado diretamente nos navegadores web por questoes de seguranca.
                Para visualizar as cameras ao vivo, utilize o aplicativo Intelbras iSIC Lite no smartphone
                ou conecte-se via VLC Media Player no computador com a URL RTSP acima.
              </p>
              <div className="mt-2 space-y-1 text-xs text-surface-400">
                <div>App: Intelbras iSIC Lite (Android/iOS)</div>
                <div>DVR: Intelbras MHDX 1104-C</div>
                <div>IP DVR: 192.168.1.200:554</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
