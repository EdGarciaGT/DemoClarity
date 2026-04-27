'use client';
import { useState, useCallback } from 'react';
import LoginScreen from './components/LoginScreen';
import HomeScreen from './components/HomeScreen';
import MovimientosScreen from './components/MovimientosScreen';
import TransferenciasScreen from './components/TransferenciasScreen';
import PagosScreen from './components/PagosScreen';
import TarjetasScreen from './components/TarjetasScreen';
import PerfilScreen from './components/PerfilScreen';
import BottomTabs from './components/BottomTabs';

export type Screen = 'login' | 'home' | 'movimientos' | 'transferencias' | 'pagos' | 'tarjetas' | 'perfil';
export const TAB_SCREENS: Screen[] = ['home', 'transferencias', 'pagos', 'tarjetas', 'perfil'];

export default function App() {
  const [screen, setScreen] = useState<Screen>('login');
  const [loggedIn, setLoggedIn] = useState(false);

  const navigate = useCallback((s: Screen) => setScreen(s), []);

  const handleLogin = useCallback(() => {
    setLoggedIn(true);
    setScreen('home');
  }, []);

  if (!loggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        {screen === 'home' && <HomeScreen navigate={navigate} />}
        {screen === 'movimientos' && <MovimientosScreen navigate={navigate} />}
        {screen === 'transferencias' && <TransferenciasScreen navigate={navigate} />}
        {screen === 'pagos' && <PagosScreen navigate={navigate} />}
        {screen === 'tarjetas' && <TarjetasScreen navigate={navigate} />}
        {screen === 'perfil' && <PerfilScreen navigate={navigate} />}
      </div>
      <BottomTabs current={screen} navigate={navigate} />
    </div>
  );
}
