'use client';
import { useState, useCallback } from 'react';
import LoginScreen from './components/LoginScreen';
import HomeScreen from './components/HomeScreen';
import MovimientosScreen from './components/MovimientosScreen';
import TransferenciasScreen from './components/TransferenciasScreen';
import PagosScreen from './components/PagosScreen';
import TarjetasScreen from './components/TarjetasScreen';
import PerfilScreen from './components/PerfilScreen';
import Sidebar from './components/Sidebar';

export type Screen = 'home' | 'movimientos' | 'transferencias' | 'pagos' | 'tarjetas' | 'perfil';

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [loggedIn, setLoggedIn] = useState(false);

  const navigate = useCallback((s: Screen) => setScreen(s), []);

  if (!loggedIn) return <LoginScreen onLogin={() => setLoggedIn(true)} />;

  return (
    <div className="flex min-h-screen">
      <Sidebar current={screen} navigate={navigate} />
      <div className="flex-1 flex flex-col overflow-hidden">
        {screen === 'home'           && <HomeScreen navigate={navigate} />}
        {screen === 'movimientos'    && <MovimientosScreen navigate={navigate} />}
        {screen === 'transferencias' && <TransferenciasScreen navigate={navigate} />}
        {screen === 'pagos'          && <PagosScreen navigate={navigate} />}
        {screen === 'tarjetas'       && <TarjetasScreen navigate={navigate} />}
        {screen === 'perfil'         && <PerfilScreen navigate={navigate} />}
      </div>
    </div>
  );
}
