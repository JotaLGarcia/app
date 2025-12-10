import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import NewsDetailPage from './pages/NewsDetailPage';
import FeedbackPage from './pages/FeedbackPage';
import Header from './components/Header';
import Footer from './components/Footer';

import DarkVeil from './component/DarkVeil';

export default function App() {
  const appStyle = {
    position: 'relative',
    minHeight: '100vh',
    overflowX: 'hidden'
  };

  const contentStyle = {
    position: 'relative',
    zIndex: 10, // garante que o conteúdo fique acima do fundo
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh'
  };

  const backgroundStyle = {
    position: 'fixed', // fica fixo no fundo
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: 1,
    pointerEvents: 'none' // permite clicar nos elementos acima
  };

  return (
    <div style={appStyle}>
      <div style={backgroundStyle}>
        <DarkVeil />
      </div>

      <div style={contentStyle}>
        <Header />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/detalhe/:id" element={<NewsDetailPage />} />
            <Route path="/feedback" element={<FeedbackPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  );
}