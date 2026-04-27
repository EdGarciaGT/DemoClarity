'use client';
import type { Screen } from '../page';

interface Props {
  current: Screen;
  navigate: (s: Screen) => void;
}

const tabs: { screen: Screen; icon: string; label: string }[] = [
  { screen: 'home',          icon: '🏠', label: 'Inicio' },
  { screen: 'transferencias',icon: '⇄',  label: 'Transferir' },
  { screen: 'pagos',         icon: '⚡', label: 'Pagos' },
  { screen: 'tarjetas',      icon: '💳', label: 'Tarjetas' },
  { screen: 'perfil',        icon: '👤', label: 'Perfil' },
];

const ACTIVE_SCREENS: Screen[] = ['home','transferencias','pagos','tarjetas','perfil'];

export default function BottomTabs({ current, navigate }: Props) {
  const active = ACTIVE_SCREENS.includes(current) ? current : 'home';

  return (
    <div className="flex border-t border-gray-100 bg-white shrink-0" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
      {tabs.map(t => {
        const isActive = active === t.screen;
        return (
          <button key={t.screen} onClick={() => navigate(t.screen)}
            className="flex flex-col items-center justify-center flex-1 py-2 gap-0.5 transition-opacity active:opacity-60">
            <span className="text-xl leading-tight" style={{ filter: isActive ? 'none' : 'grayscale(1) opacity(0.5)' }}>
              {t.icon}
            </span>
            <span className="text-xs font-medium transition-colors"
              style={{ color: isActive ? '#003865' : '#aaa' }}>
              {t.label}
            </span>
            {isActive && <div className="w-1 h-1 rounded-full" style={{ backgroundColor: '#02C1D4' }} />}
          </button>
        );
      })}
    </div>
  );
}
