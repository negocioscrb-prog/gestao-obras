import React, { useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useObra } from '../contexts/ObraContext';
import {
  LayoutDashboard, FolderOpen, BarChart3, Layers, Calendar,
  BookOpen, Camera, LogOut, Menu, X, ChevronRight, Building2, HardHat
} from 'lucide-react';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/projetos', icon: FolderOpen, label: 'Projetos' },
  { path: '/quantitativos', icon: BarChart3, label: 'Quantitativos' },
  { path: '/modelos', icon: Layers, label: 'Modelos' },
  { path: '/cronograma', icon: Calendar, label: 'Cronograma' },
  { path: '/diario', icon: BookOpen, label: 'Diario' },
  { path: '/cameras', icon: Camera, label: 'Cameras' },
];

interface LayoutProps { children: ReactNode; }

export default function Layout({ children }: LayoutProps) {
  const { user, logout } = useAuth();
  const { selectedObra } = useObra();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNav = (path: string) => {
    navigate(path);
    setSidebarOpen(false);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (location.pathname === '/obras') {
    return <>{children}</>;
  }

  return (
    <div className="flex h-screen bg-surface-950 overflow-hidden">
      {/* Sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/60" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-surface-900 border-r border-surface-700
        transform transition-transform duration-300 ease-in-out
        lg:relative lg:translate-x-0 lg:flex lg:flex-col
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-surface-700">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-700 rounded-lg flex items-center justify-center">
              <HardHat size={16} className="text-white" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Gestao de Obras</div>
              <div className="text-xs text-surface-400">v1.0.0 PWA</div>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-surface-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* Obra selecionada */}
        {selectedObra && (
          <button
            onClick={() => handleNav('/obras')}
            className="flex items-center gap-3 px-4 py-3 border-b border-surface-700 hover:bg-surface-800 transition-colors"
          >
            <div className="w-8 h-8 bg-surface-700 rounded-lg flex items-center justify-center flex-shrink-0">
              <Building2 size={14} className="text-primary-400" />
            </div>
            <div className="flex-1 min-w-0 text-left">
              <div className="text-xs text-surface-400">Obra ativa</div>
              <div className="text-sm font-medium text-white truncate">{selectedObra.nome}</div>
            </div>
            <ChevronRight size={14} className="text-surface-500" />
          </button>
        )}

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-2">
          {navItems.map(item => {
            const active = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 transition-colors ${
                  active
                    ? 'bg-primary-900/50 text-primary-300 border-r-2 border-primary-500'
                    : 'text-surface-300 hover:bg-surface-800 hover:text-white'
                }`}
              >
                <item.icon size={18} />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User footer */}
        <div className="border-t border-surface-700 p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-primary-700 rounded-full flex items-center justify-center text-xs font-bold text-white">
              {user?.nome.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white truncate">{user?.nome}</div>
              <div className="text-xs text-surface-400 truncate">{user?.perfil}</div>
            </div>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 text-surface-400 hover:text-red-400 text-sm w-full transition-colors">
            <LogOut size={14} />
            <span>Sair</span>
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar (mobile) */}
        <header className="lg:hidden flex items-center gap-3 px-4 py-3 bg-surface-900 border-b border-surface-700">
          <button onClick={() => setSidebarOpen(true)} className="text-surface-400 hover:text-white">
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-2">
            <HardHat size={16} className="text-primary-400" />
            <span className="text-sm font-semibold text-white">
              {navItems.find(n => n.path === location.pathname)?.label ?? 'Gestao de Obras'}
            </span>
          </div>
          {selectedObra && (
            <span className="ml-auto text-xs text-surface-400 truncate max-w-[100px]">{selectedObra.codigo}</span>
          )}
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Bottom nav (mobile) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface-900 border-t border-surface-700 z-30 pb-1">
        <div className="flex">
          {navItems.slice(0, 5).map(item => {
            const active = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className={`flex-1 flex flex-col items-center py-2 gap-0.5 transition-colors ${
                  active ? 'text-primary-400' : 'text-surface-500'
                }`}
              >
                <item.icon size={18} />
                <span className="text-[10px]">{item.label.length > 6 ? item.label.substring(0, 5) + '.' : item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

