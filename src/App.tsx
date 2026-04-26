import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ObraProvider } from './contexts/ObraContext';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import ObraSelectPage from './pages/ObraSelectPage';
import DashboardPage from './pages/DashboardPage';
import ProjectsPage from './pages/ProjectsPage';
import QuantitativosPage from './pages/QuantitativosPage';
import ModelosPage from './pages/ModelosPage';
import CronogramaPage from './pages/CronogramaPage';
import DiarioPage from './pages/DiarioPage';
import CamerasPage from './pages/CamerasPage';

function ProtectedRoutes() {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-surface-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-surface-400 text-sm">Carregando...</span>
        </div>
      </div>
    );
  }
  
  if (!user) return <Navigate to="/login" replace />;
  
  return (
    <ObraProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/obras" replace />} />
          <Route path="/obras" element={<ObraSelectPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/projetos" element={<ProjectsPage />} />
          <Route path="/quantitativos" element={<QuantitativosPage />} />
          <Route path="/modelos" element={<ModelosPage />} />
          <Route path="/cronograma" element={<CronogramaPage />} />
          <Route path="/diario" element={<DiarioPage />} />
          <Route path="/cameras" element={<CamerasPage />} />
          <Route path="*" element={<Navigate to="/obras" replace />} />
        </Routes>
      </Layout>
    </ObraProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/*" element={<ProtectedRoutes />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
