import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { AuthPage } from './pages/AuthPage';
import { AppLayout } from './components/AppLayout';
import HomePage from './pages/HomePage';
import { DashboardPage } from './pages/DashboardPage';
import { AutomationPage } from './pages/AutomationPage';
import { WorkflowsPage } from './pages/WorkflowsPage';
import { MarketplacePage } from './pages/MarketplacePage';
import { AgentsPage } from './pages/AgentsPage';
import { AffiliatePage } from './pages/AffiliatePage';
import { GuidesPage } from './pages/GuidesPage';
import { ToolsPage } from './pages/ToolsPage';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Routes>
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/" element={<HomePage />} />
              <Route path="/*" element={
                <AppLayout>
                  <Routes>
                    <Route path="/dashboard" element={<DashboardPage />} />
                    <Route path="/automation" element={<AutomationPage />} />
                    <Route path="/workflows" element={<WorkflowsPage />} />
                    <Route path="/marketplace" element={<MarketplacePage />} />
                    <Route path="/agents" element={<AgentsPage />} />
                    <Route path="/affiliate" element={<AffiliatePage />} />
                    <Route path="/guides" element={<GuidesPage />} />
                    <Route path="/tools" element={<ToolsPage />} />
                  </Routes>
                </AppLayout>
              } />
            </Routes>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#363636',
                  color: '#fff',
                },
              }}
            />
          </div>
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;