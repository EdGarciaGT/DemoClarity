'use client';
import { useEffect, useState } from 'react';
import { cards, fmt } from '../data/banking';
import type { Screen } from '../page';

declare global { interface Window { clarity?: (...a: unknown[]) => void } }

interface Props { navigate: (s: Screen) => void }

export default function TarjetasScreen({ navigate: _navigate }: { navigate?: (s: Screen) => void }) {
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [blocked, setBlocked] = useState<Record<string, boolean>>({});
  const [nfc, setNfc] = useState<Record<string, boolean>>({ c1: true, c2: true, c3: false });
  const [intl, setIntl] = useState<Record<string, boolean>>({ c1: false, c2: true, c3: false });

  useEffect(() => {
    window.clarity?.('set', 'screen', 'Tarjetas');
  }, []);

  const card = cards[idx];
  const used = card.limit > 0 ? (card.used / card.limit) * 100 : 0;

  const reveal = () => {
    setRevealed(r => ({ ...r, [card.id]: !r[card.id] }));
    window.clarity?.('set', 'card_number_reveal', 'true');
  };

  const block = () => {
    const nb = !blocked[card.id];
    setBlocked(b => ({ ...b, [card.id]: nb }));
    window.clarity?.('set', 'card_blocked', nb ? 'true' : 'false');
  };

  const toggleNfc = () => {
    setNfc(n => ({ ...n, [card.id]: !n[card.id] }));
    window.clarity?.('set', 'card_toggle', 'nfc');
  };

  const toggleIntl = () => {
    setIntl(n => ({ ...n, [card.id]: !n[card.id] }));
    window.clarity?.('set', 'card_toggle', 'international');
  };

  return (
    <div className="flex flex-col min-h-full" style={{ backgroundColor: '#F5F7FA' }}>
      {/* Header */}
      <div className="px-4 pt-5 pb-4" style={{ backgroundColor: '#003865' }}>
        <p className="text-white font-semibold text-base">Mis Tarjetas</p>
      </div>

      {/* Cards carousel */}
      <div className="flex gap-3 px-4 pt-5 pb-2 overflow-x-auto snap-x">
        {cards.map((c, i) => (
          <button key={c.id} onClick={() => setIdx(i)}
            className="snap-center shrink-0 w-64 h-40 rounded-2xl p-4 relative overflow-hidden transition-transform active:scale-95"
            style={{ background: `linear-gradient(135deg, var(--tw-gradient-stops))` }}>
            <div className={`absolute inset-0 bg-gradient-to-br ${c.bg} rounded-2xl`} />
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="flex justify-between items-start">
                <span className="text-white text-xs font-medium opacity-80">{c.type}</span>
                {blocked[c.id] && <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">Bloqueada</span>}
              </div>
              <div>
                <p className="text-white font-mono text-base tracking-widest">
                  {revealed[c.id] ? c.number : c.number}
                </p>
                <div className="flex justify-between mt-1">
                  <span className="text-blue-200 text-xs">{c.holder}</span>
                  <span className="text-blue-200 text-xs">{c.expiry}</span>
                </div>
              </div>
            </div>
            {i === idx && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full" style={{ backgroundColor: '#02C1D4' }} />
            )}
          </button>
        ))}
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-1.5 pb-1">
        {cards.map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full transition-all"
            style={{ backgroundColor: i === idx ? '#02C1D4' : '#ccc' }} />
        ))}
      </div>

      {/* Credit bar */}
      {card.limit > 0 && (
        <div className="mx-4 mt-3 bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex justify-between text-xs mb-2">
            <span className="text-gray-500">Crédito usado</span>
            <span className="font-semibold" style={{ color: '#003865' }}>{fmt(card.used)} / {fmt(card.limit)}</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all" style={{ width: `${used}%`, backgroundColor: used > 80 ? '#ef4444' : '#02C1D4' }} />
          </div>
          <p className="text-xs text-gray-400 mt-1">Disponible: {fmt(card.limit - card.used)}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 mx-4 mt-3">
        <ActionBtn icon="👁" label={revealed[card.id] ? 'Ocultar' : 'Ver número'} onClick={reveal} />
        <ActionBtn icon={blocked[card.id] ? '🔓' : '🔒'} label={blocked[card.id] ? 'Desbloquear' : 'Bloquear'} onClick={block} danger={!blocked[card.id]} />
        <ActionBtn icon="📋" label="Estado de cuenta" onClick={() => {}} />
      </div>

      {/* Toggles */}
      <div className="mx-4 mt-3 bg-white rounded-2xl shadow-sm overflow-hidden">
        <Toggle label="Pago sin contacto (NFC)" icon="📡" value={nfc[card.id] ?? true} onChange={toggleNfc} />
        <Toggle label="Compras internacionales" icon="🌍" value={intl[card.id] ?? false} onChange={toggleIntl} border />
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="text-xl">🔔</span>
            <div>
              <p className="text-sm font-medium text-gray-800">Alertas de compra</p>
              <p className="text-xs text-gray-400">Notificaciones en tiempo real</p>
            </div>
          </div>
          <span className="text-xs text-green-500 bg-green-50 px-2 py-1 rounded-full">Activo</span>
        </div>
      </div>
      <div className="h-4" />
    </div>
  );
}

function ActionBtn({ icon, label, onClick, danger }: { icon: string; label: string; onClick: () => void; danger?: boolean }) {
  return (
    <button onClick={onClick} className="flex-1 flex flex-col items-center gap-1 p-3 rounded-2xl bg-white shadow-sm active:opacity-70 transition-opacity">
      <span className="text-xl">{icon}</span>
      <span className="text-xs text-center font-medium" style={{ color: danger ? '#ef4444' : '#003865' }}>{label}</span>
    </button>
  );
}

function Toggle({ label, icon, value, onChange, border }: { label: string; icon: string; value: boolean; onChange: () => void; border?: boolean }) {
  return (
    <div className={`flex items-center justify-between px-4 py-3 ${border ? 'border-t border-gray-50' : ''}`}>
      <div className="flex items-center gap-3">
        <span className="text-xl">{icon}</span>
        <p className="text-sm font-medium text-gray-800">{label}</p>
      </div>
      <button onClick={onChange} className="w-11 h-6 rounded-full transition-all relative"
        style={{ backgroundColor: value ? '#02C1D4' : '#ddd' }}>
        <span className="absolute top-0.5 transition-all w-5 h-5 bg-white rounded-full shadow-sm"
          style={{ left: value ? '22px' : '2px' }} />
      </button>
    </div>
  );
}
