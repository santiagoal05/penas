import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout/Layout';
import Dashboard from './components/Dashboard/Dashboard';
import EventosList from './components/Eventos/EventosList';
import MiembrosList from './components/Miembros/MiembrosList';
import ConsumosList from './components/Consumos/ConsumosList';
import GastosList from './components/Gastos/GastosList';

function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/eventos" element={<EventosList />} />
            <Route path="/miembros" element={<MiembrosList />} />
            <Route path="/consumos" element={<ConsumosList />} />
            <Route path="/gastos" element={<GastosList />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}

export default App;
