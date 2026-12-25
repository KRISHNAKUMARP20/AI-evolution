import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { MainLayout } from './layouts/MainLayout';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Top5AI } from './pages/Top5AI';
import { CompleteGuide } from './pages/CompleteGuide';
import { ClaudeEvolution } from './pages/ClaudeEvolution';
import { GrokEvolution } from './pages/GrokEvolution';
import { GeminiEvolution } from './pages/GeminiEvolution';
import { PerplexityEvolution } from './pages/PerplexityEvolution';
import { GPTTimeline } from './pages/GPTTimeline';
import { ModelExplorer } from './pages/ModelExplorer';
import { ModelDetailsPage } from './pages/ModelDetailsPage';
import { ModelComparison } from './pages/ModelComparison';
import { TransformerArchitecture } from './pages/TransformerArchitecture';
import { Quiz } from './pages/Quiz';
import { Glossary } from './pages/Glossary';

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <MainLayout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route
                path="/top-ai"
                element={
                  <ProtectedRoute>
                    <Top5AI />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/guide"
                element={
                  <ProtectedRoute>
                    <CompleteGuide />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/claude"
                element={
                  <ProtectedRoute>
                    <ClaudeEvolution />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/grok"
                element={
                  <ProtectedRoute>
                    <GrokEvolution />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/gemini"
                element={
                  <ProtectedRoute>
                    <GeminiEvolution />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/perplexity"
                element={
                  <ProtectedRoute>
                    <PerplexityEvolution />
                  </ProtectedRoute>
                }
              />
              <Route path="/timeline" element={<GPTTimeline />} />
              <Route path="/models" element={<ModelExplorer />} />
              <Route path="/models/:id" element={<ModelDetailsPage />} />
              <Route path="/comparison" element={<ModelComparison />} />
              <Route path="/architecture" element={<TransformerArchitecture />} />
              <Route path="/quiz" element={<Quiz />} />
              <Route path="/glossary" element={<Glossary />} />
            </Routes>
          </MainLayout>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
