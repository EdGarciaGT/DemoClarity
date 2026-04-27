'use client';
import { useEffect, useState } from 'react';
import { accounts, transactions, fmt } from '../data/banking';
import type { Screen } from '../page';

declare global { interface Window { clarity?: (...a: unknown[]) => void } }

interface Props { navigate: (s: Screen) => void }

export default function HomeScreen({ navigate }: Props) {
  const [acctIdx, setAcctIdx] = useState(0);
  const [showBalance, setShowBalance] = useState(true);
  const acc = accounts[acctIdx];
  const recent = transactions.filter(t => t.accountId === acc.id).slice(0, 4);

  useEffect(() => {
    window.clarity?.('set', 'screen', 'Home');
  }, []);

  const quickActions = [
    { label: 'Transferir', icon: '⇄', screen: 'transferencias' as Screen },
    { label: 'Pagar', icon: '⚡', screen: 'pagos' as Screen },
    { label: 'Tarjetas', icon: '💳', screen: 'tarjetas' as Screen },
    { label: 'Historial', icon: '📋', screen: 'movimientos' as Screen },
  ];

  return (
    <div className="flex flex-col min-h-full" style={{ backgroundColor: '#F5F7FA' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-5 pb-4" style={{ backgroundColor: '#003865' }}>
        <div>
          <p className="text-blue-200 text-xs">Bienvenido</p>
          <p className="text-white font-semibold text-base">Edgar García</p>
        </div>
        <div className="flex gap-2">
          <button className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(255,255,255,0.12)' }}>
            <span className="text-white text-sm">🔔</span>
          </button>
          <button className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(255,255,255,0.12)' }}>
            <span className="text-white text-sm">👤</span>
          </button>
        </div>
      </div>

      {/* Balance card */}
      <div className="mx-4 -mt-1 rounded-2xl p-5 shadow-lg" style={{ background: 'linear-gradient(135deg,#003865 0%,#005a9e 100%)' }}>
        {/* Account tabs */}
        <div className="flex gap-2 mb-4">
          {accounts.map((a, i) => (
            <button key={a.id} onClick={() => setAcctIdx(i)}
              className="px-3 py-1 rounded-full text-xs transition-all"
              style={{ backgroundColor: i === acctIdx ? '#02C1D4' : 'rgba(255,255,255,0.15)', color: 'white' }}>
              {a.number}
            </button>
          ))}
        </div>
        <p className="text-blue-200 text-xs mb-1">{acc.alias} · {acc.type}</p>
        <div className="flex items-center gap-2">
          <p className="text-white font-bold text-3xl">
            {showBalance ? fmt(acc.balance, acc.currency === 'USD' ? '$' : 'Q') : '••••••'}
          </p>
          <button onClick={() => setShowBalance(v => !v)} className="text-blue-200 text-lg">
            {showBalance ? '👁' : '🙈'}
          </button>
        </div>
        <p className="text-blue-200 text-xs mt-1">Saldo disponible</p>
      </div>

      {/* Quick actions */}
      <div className="flex justify-around mx-4 mt-4 p-3 rounded-2xl bg-white shadow-sm">
        {quickActions.map(a => (
          <button key={a.label} onClick={() => navigate(a.screen)}
            className="flex flex-col items-center gap-1 px-2">
            <div className="w-11 h-11 rounded-full flex items-center justify-center text-xl"
              style={{ backgroundColor: '#EBF5FF' }}>
              {a.icon}
            </div>
            <span className="text-xs font-medium" style={{ color: '#003865' }}>{a.label}</span>
          </button>
        ))}
      </div>

      {/* Recent movements */}
      <div className="mx-4 mt-4 rounded-2xl bg-white shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          <p className="font-semibold text-sm" style={{ color: '#003865' }}>Movimientos recientes</p>
          <button onClick={() => navigate('movimientos')} className="text-xs" style={{ color: '#02C1D4' }}>
            Ver todos
          </button>
        </div>
        {recent.map((t, i) => (
          <div key={t.id} className={`flex items-center gap-3 px-4 py-3 ${i < recent.length - 1 ? 'border-b border-gray-50' : ''}`}>
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-50 text-lg shrink-0">
              {t.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate">{t.description}</p>
              <p className="text-xs text-gray-400">{t.date} · {t.time}</p>
            </div>
            <p className={`text-sm font-semibold shrink-0 ${t.type === 'credit' ? 'text-green-600' : 'text-gray-800'}`}>
              {t.type === 'credit' ? '+' : '-'}{fmt(t.amount)}
            </p>
          </div>
        ))}
      </div>

      {/* Loan banner */}
      <div className="mx-4 mt-4 mb-4 rounded-2xl p-4 flex items-center gap-3"
        style={{ background: 'linear-gradient(135deg,#FFB91C,#ff9800)' }}>
        <span className="text-2xl">🏠</span>
        <div className="flex-1">
          <p className="font-bold text-sm text-white">Crédito preaprobado</p>
          <p className="text-xs text-yellow-100">Hasta Q 150,000 · Tasa preferencial</p>
        </div>
        <button className="px-3 py-1 bg-white rounded-full text-xs font-semibold" style={{ color: '#FFB91C' }}>
          Ver más
        </button>
      </div>
    </div>
  );
}
