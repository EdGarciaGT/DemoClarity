'use client';
import type { Screen } from '../page';

interface Props { current: Screen; navigate: (s: Screen) => void }

const nav: { screen: Screen; icon: string; label: string }[] = [
  { screen: 'home',           icon: '🏠', label: 'Inicio' },
  { screen: 'transferencias', icon: '💸', label: 'Transferencias' },
  { screen: 'pagos',          icon: '⚡', label: 'Pago de Servicios' },
  { screen: 'tarjetas',       icon: '💳', label: 'Mis Tarjetas' },
  { screen: 'movimientos',    icon: '📊', label: 'Movimientos' },
  { screen: 'regalos',        icon: '🎁', label: 'Inventario de Regalos' },
  { screen: 'perfil',         icon: '👤', label: 'Mi Perfil' },
];

export default function Sidebar({ current, navigate }: Props) {
  return (
    <aside className="hidden lg:flex w-60 flex-col shrink-0" style={{ backgroundColor: '#003865' }}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-6 border-b border-white/10">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-white text-sm shrink-0"
          style={{ backgroundColor: '#02C1D4' }}>BD</div>
        <div>
          <p className="text-white font-bold text-sm leading-tight">Banco Demo</p>
          <p className="text-blue-300 text-xs">Banca en línea</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 px-3 py-4 flex-1">
        {nav.map(item => {
          const active = current === item.screen;
          return (
            <button key={item.screen} onClick={() => navigate(item.screen)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all w-full"
              style={{
                backgroundColor: active ? 'rgba(2,193,212,0.18)' : 'transparent',
                borderLeft: active ? '3px solid #02C1D4' : '3px solid transparent',
              }}>
              <span className="text-base w-5 text-center">{item.icon}</span>
              <span className="text-sm font-medium" style={{ color: active ? '#02C1D4' : 'rgba(255,255,255,0.7)' }}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-white/10">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
            style={{ backgroundColor: '#02C1D4' }}>EG</div>
          <div className="min-w-0">
            <p className="text-white text-xs font-medium truncate">Edgar García</p>
            <p className="text-blue-300 text-xs">Cliente Premium</p>
          </div>
        </div>
        <button onClick={() => window.location.reload()}
          className="w-full text-xs py-2 rounded-lg transition-colors"
          style={{ color: 'rgba(255,255,255,0.5)', backgroundColor: 'rgba(255,255,255,0.07)' }}>
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
