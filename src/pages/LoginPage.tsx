import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { HardHat, Eye, EyeOff, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('admin@gestaoobras.com');
  const [password, setPassword] = useState('demo123');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const ok = await login(email, password);
      if (ok) {
        navigate('/obras');
      } else {
        setError('Credenciais invalidas. Use o email e senha de demonstracao.');
      }
    } catch {
      setError('Erro ao fazer login. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-surface-950 via-surface-900 to-primary-900/20 flex flex-col items-center justify-center p-4">
      {/* Logo */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-20 h-20 bg-primary-700 rounded-3xl flex items-center justify-center shadow-xl shadow-primary-900/50 mb-4">
          <HardHat size={40} className="text-white" />
        </div>
        <h1 className="text-3xl font-bold text-white">Gestao de Obras</h1>
        <p className="text-surface-400 text-sm mt-1">Sistema de Acompanhamento de Obras</p>
      </div>

      {/* Card */}
      <div className="w-full max-w-md">
        <div className="card">
          <h2 className="text-lg font-semibold text-white mb-6">Entrar na conta</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs text-surface-400 mb-1 block">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="input-field"
                placeholder="seu@email.com"
                required
              />
            </div>
            <div>
              <label className="text-xs text-surface-400 mb-1 block">Senha</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="input-field pr-10"
                  placeholder="Sua senha"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2 bg-red-900/20 border border-red-800/50 rounded-xl p-3">
                <AlertCircle size={16} className="text-red-400 mt-0.5 flex-shrink-0" />
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 mt-2">
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : null}
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          {/* Demo hint */}
          <div className="mt-4 p-3 bg-surface-700/50 rounded-xl">
            <p className="text-xs text-surface-400 mb-2 font-medium">Usuarios de demonstracao:</p>
            <div className="space-y-1 text-xs text-surface-300">
              <div>admin@gestaoobras.com — Admin</div>
              <div>felipe@gestaoobras.com — Engenheiro</div>
              <div>cesar@gestaoobras.com — Proprietario</div>
              <div className="text-surface-500">Qualquer senha funciona</div>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-6 text-xs text-surface-600">Gestao de Obras PWA v1.0 — Offline First</p>
    </div>
  );
}
