import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/sidebar';
import Jarvis from './pages/Jarvis';
import Settings from './pages/Settings';

export default function App() {
  
  return (
    <div className="app">
      <Sidebar />
      <main className="content">
        <Routes>
          <Route path="/" element={<Jarvis />} />
          <Route path="/Settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  );
};
