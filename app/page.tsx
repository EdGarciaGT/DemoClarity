'use client';
import { useState, useCallback } from 'react';
import LoginScreen from './components/LoginScreen';
import HomeScreen from './components/HomeScreen';
import MovimientosScreen from './components/MovimientosScreen';
import TransferenciasScreen from './components/TransferenciasScreen';
import PagosScreen from './components/PagosScreen';
import TarjetasScreen from './components/TarjetasScreen';
import PerfilScreen from './components/PerfilScreen';
import RegalosScreen from './components/RegalosScreen';
import Sidebar from './components/Sidebar';

export type Screen = 'home' | 'movimientos' | 'transferencias' | 'pagos' | 'tarjetas' | 'perfil' | 'regalos';

const bottomNav: { screen: Screen; icon: string; label: string }[] = [
  { screen: 'home',           icon: '🏠', label: 'Inicio' },
  { screen: 'transferencias', icon: '💸', label: 'Transferir' },
  { screen: 'pagos',          icon: '⚡', label: 'Pagar' },
  { screen: 'tarjetas',       icon: '💳', label: 'Tarjetas' },
  { screen: 'perfil',         icon: '👤', label: 'Perfil' },
];

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [loggedIn, setLoggedIn] = useState(false);

  const navigate = useCallback((s: Screen) => setScreen(s), []);

  if (!loggedIn) return <LoginScreen onLogin={() => setLoggedIn(true)} />;

  return (
    <div className="flex flex-col h-screen">
      {/* Main content row */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <Sidebar current={screen} navigate={navigate} />
        <div className="flex-1 min-h-0 overflow-hidden">
          <div key={screen} className="fade-in h-full flex flex-col">
            {screen === 'home'           && <HomeScreen navigate={navigate} />}
            {screen === 'movimientos'    && <MovimientosScreen navigate={navigate} />}
            {screen === 'transferencias' && <TransferenciasScreen navigate={navigate} />}
            {screen === 'pagos'          && <PagosScreen navigate={navigate} />}
            {screen === 'tarjetas'       && <TarjetasScreen navigate={navigate} />}
            {screen === 'perfil'         && <PerfilScreen navigate={navigate} />}
            {screen === 'regalos'        && <RegalosScreen navigate={navigate} />}
          </div>
        </div>
      </div>

      {/* Bottom navigation — mobile only */}
      <nav className="flex lg:hidden shrink-0 bg-white border-t border-gray-200"
        style={{ boxShadow: '0 -2px 10px rgba(0,0,0,0.06)' }}>
        {bottomNav.map(item => {
          const active = screen === item.screen;
          return (
            <button key={item.screen} onClick={() => navigate(item.screen)}
              className="flex-1 flex flex-col items-center gap-0.5 py-2 transition-colors"
              style={{ color: active ? '#02C1D4' : '#9CA3AF' }}>
              <span className="text-xl leading-none">{item.icon}</span>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
