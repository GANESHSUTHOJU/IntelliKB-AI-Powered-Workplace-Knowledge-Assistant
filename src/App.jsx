import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import MainLayout from './layouts/MainLayout';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import Documents from './pages/Documents';
import AIAssistant from './pages/AIAssistant';
import Summaries from './pages/Summaries';
import KnowledgeSpaces from './pages/KnowledgeSpaces';
import Tags from './pages/Tags';
import Analytics from './pages/Analytics';
import SlackIntegration from './pages/SlackIntegration';
import Settings from './pages/Settings';

import OAuthCallback from './pages/OAuthCallback';

const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = useApp();
  return isLoggedIn ? <MainLayout>{children}</MainLayout> : <Navigate to="/login" replace />;
};

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          {/* Public Landing & Authentication */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/auth/callback" element={<OAuthCallback />} />

          {/* Protected Console Views */}
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/documents" element={<ProtectedRoute><Documents /></ProtectedRoute>} />
          <Route path="/assistant" element={<ProtectedRoute><AIAssistant /></ProtectedRoute>} />
          <Route path="/summaries" element={<ProtectedRoute><Summaries /></ProtectedRoute>} />
          <Route path="/spaces" element={<ProtectedRoute><KnowledgeSpaces /></ProtectedRoute>} />
          <Route path="/tags" element={<ProtectedRoute><Tags /></ProtectedRoute>} />
          <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
          <Route path="/slack" element={<ProtectedRoute><SlackIntegration /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
