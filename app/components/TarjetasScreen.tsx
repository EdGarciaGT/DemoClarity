'use client';
import { useEffect, useState } from 'react';
import { cards, fmt } from '../data/banking';
import type { Screen } from '../page';

declare global { interface Window { clarity?: (...a: unknown[]) => void } }
interface Props { navigate: (s: Screen) => void }

export default function TarjetasScreen({ navigate: _navigate }: Props) {
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [blocked, setBlocked] = useState<Record<string, boolean>>({});
  const [nfc, setNfc] = useState<Record<string, boolean>>({ c1: true, c2: true, c3: false });
  const [intl, setIntl] = useState<Record<string, boolean>>({ c1: false, c2: true, c3: false });

  useEffect(() => { window.clarity?.('set', 'screen', 'Tarjetas'); }, []);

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

  return (
    <div className="flex-1 overflow-y-auto" style={{ backgroundColor: '#F0F2F5' }}>
      <div className="px-8 py-6 bg-white border-b border-gray-100">
        <p className="font-bold text-xl" style={{ color: '#003865' }}>Mis Tarjetas</p>
      </div>

      <div className="p-6 lg:p-8 max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Cards column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <p className="font-semibold text-sm" style={{ color: '#003865' }}>Selecciona una tarjeta</p>
            {cards.map((c, i) => (
              <button key={c.id} onClick={() => setIdx(i)}
                className={`relative h-48 rounded-2xl p-6 text-left overflow-hidden transition-all hover:scale-105`}
                style={{ outline: i === idx ? '3px solid #02C1D4' : '3px solid transparent', outlineOffset: '2px' }}>
                <div className={`absolute inset-0 bg-gradient-to-br ${c.bg} rounded-2xl`} />
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-white text-sm font-medium opacity-80">{c.type}</span>
                    <div className="flex gap-2 items-center">
                      {blocked[c.id] && <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">Bloqueada</span>}
                      {i === idx && <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full">Activa</span>}
                    </div>
                  </div>
                  <div>
                    <p className="text-white font-mono text-base tracking-widest mb-1">{c.number}</p>
                    <div className="flex justify-between">
                      <span className="text-blue-200 text-xs">{c.holder}</span>
                      <span className="text-blue-200 text-xs">{c.expiry}</span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Details column */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <div className="bg-white rounded-2xl p-7 border border-gray-200" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="font-bold text-xl" style={{ color: '#003865' }}>{card.type}</p>
                  <p className="text-gray-400 text-sm mt-0.5">{card.holder}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${blocked[card.id] ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-600'}`}>
                  {blocked[card.id] ? 'Bloqueada' : 'Activa'}
                </span>
              </div>

              {card.limit > 0 && (
                <div className="mb-7">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-500">Crédito utilizado</span>
                    <span className="font-semibold" style={{ color: '#003865' }}>{fmt(card.used)} / {fmt(card.limit)}</span>
                  </div>
                  <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: `${used}%`, backgroundColor: used > 80 ? '#EF4444' : '#02C1D4' }} />
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-xs text-gray-400">Disponible: {fmt(card.limit - card.used)}</span>
                    <span className="text-xs text-gray-400">{Math.round(used)}% utilizado</span>
                  </div>
                </div>
              )}

              {/* Action buttons */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <button onClick={reveal}
                  className="flex items-center gap-2 p-4 rounded-xl border-2 text-sm font-medium transition-all hover:bg-gray-50"
                  style={{ borderColor: '#E5E7EB', color: '#003865' }}>
                  <span>👁</span> {revealed[card.id] ? 'Ocultar número' : 'Ver número completo'}
                </button>
                <button onClick={block}
                  className="flex items-center gap-2 p-4 rounded-xl border-2 text-sm font-medium transition-all hover:bg-gray-50"
                  style={{ borderColor: blocked[card.id] ? '#22C55E' : '#EF4444', color: blocked[card.id] ? '#22C55E' : '#EF4444' }}>
                  <span>{blocked[card.id] ? '🔓' : '🔒'}</span> {blocked[card.id] ? 'Desbloquear' : 'Bloquear tarjeta'}
                </button>
              </div>

              {/* Toggles */}
              <div className="border rounded-xl overflow-hidden border-gray-100">
                <Toggle label="Pago sin contacto (NFC)" sub="Compras con solo acercar" icon="📡"
                  value={nfc[card.id] ?? true}
                  onChange={() => { setNfc(n => ({ ...n, [card.id]: !n[card.id] })); window.clarity?.('set', 'card_toggle', 'nfc'); }} />
                <Toggle label="Compras internacionales" sub="Transacciones en el exterior" icon="🌍" border
                  value={intl[card.id] ?? false}
                  onChange={() => { setIntl(n => ({ ...n, [card.id]: !n[card.id] })); window.clarity?.('set', 'card_toggle', 'international'); }} />
                <div className="flex items-center justify-between px-4 py-4 border-t border-gray-50">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🔔</span>
                    <div>
                      <p className="text-sm font-medium text-gray-800">Alertas de compra</p>
                      <p className="text-xs text-gray-400">Notificación por cada transacción</p>
                    </div>
                  </div>
                  <span className="text-xs text-green-500 bg-green-50 px-2.5 py-1 rounded-full font-medium">Activo</span>
                </div>
              </div>
            </div>

            {/* Card info */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
              <p className="font-bold text-base mb-4" style={{ color: '#003865' }}>Información de la tarjeta</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl" style={{ backgroundColor: '#F8F9FA' }}>
                  <p className="text-xs text-gray-400 mb-1">Número</p>
                  <p className="text-sm font-mono font-semibold text-gray-700">{card.number}</p>
                </div>
                <div className="p-4 rounded-xl" style={{ backgroundColor: '#F8F9FA' }}>
                  <p className="text-xs text-gray-400 mb-1">Vencimiento</p>
                  <p className="text-sm font-semibold text-gray-700">{card.expiry}</p>
                </div>
                <div className="p-4 rounded-xl" style={{ backgroundColor: '#F8F9FA' }}>
                  <p className="text-xs text-gray-400 mb-1">Titular</p>
                  <p className="text-sm font-semibold text-gray-700">{card.holder}</p>
                </div>
                <div className="p-4 rounded-xl" style={{ backgroundColor: '#F8F9FA' }}>
                  <p className="text-xs text-gray-400 mb-1">CVV</p>
                  <p className="text-sm font-semibold text-gray-700">•••</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Toggle({ label, sub, icon, value, onChange, border }: { label: string; sub: string; icon: string; value: boolean; onChange: () => void; border?: boolean }) {
  return (
    <div className={`flex items-center justify-between px-4 py-4 ${border ? 'border-t border-gray-50' : ''}`}>
      <div className="flex items-center gap-3">
        <span className="text-xl">{icon}</span>
        <div>
          <p className="text-sm font-medium text-gray-800">{label}</p>
          <p className="text-xs text-gray-400">{sub}</p>
        </div>
      </div>
      <button onClick={onChange} className="w-12 h-6 rounded-full transition-all relative shrink-0"
        style={{ backgroundColor: value ? '#02C1D4' : '#D1D5DB' }}>
        <span className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all"
          style={{ left: value ? '26px' : '2px' }} />
      </button>
    </div>
  );
}
