'use client';
import { useEffect, useState } from 'react';
import { accounts, transactions, fmt } from '../data/banking';
import type { Screen } from '../page';

declare global { interface Window { clarity?: (...a: unknown[]) => void } }

interface Props { navigate: (s: Screen) => void }

export default function MovimientosScreen({ navigate }: Props) {
  const [acctIdx, setAcctIdx] = useState(0);
  const [filter, setFilter] = useState<'todos' | 'credito' | 'debito'>('todos');
  const acc = accounts[acctIdx];

  useEffect(() => {
    window.clarity?.('set', 'screen', 'Movimientos');
  }, []);

  const all = transactions.filter(t => t.accountId === acc.id);
  const filtered = filter === 'todos' ? all : all.filter(t => t.type === (filter === 'credito' ? 'credit' : 'debit'));

  return (
    <div className="flex flex-col min-h-full" style={{ backgroundColor: '#F5F7FA' }}>
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-5 pb-4" style={{ backgroundColor: '#003865' }}>
        <button onClick={() => navigate('home')} className="text-white text-lg">←</button>
        <p className="text-white font-semibold text-base flex-1">Movimientos</p>
      </div>

      {/* Account selector */}
      <div className="flex gap-2 px-4 pt-4 pb-2 overflow-x-auto">
        {accounts.map((a, i) => (
          <button key={a.id} onClick={() => setAcctIdx(i)}
            className="px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all"
            style={{
              backgroundColor: i === acctIdx ? '#003865' : 'white',
              color: i === acctIdx ? 'white' : '#003865',
              border: `1px solid ${i === acctIdx ? '#003865' : '#ddd'}`
            }}>
            {a.alias}
          </button>
        ))}
      </div>

      {/* Balance mini */}
      <div className="mx-4 my-2 p-4 rounded-xl bg-white shadow-sm flex justify-between items-center">
        <div>
          <p className="text-xs text-gray-400">{acc.type}</p>
          <p className="font-bold text-lg" style={{ color: '#003865' }}>{fmt(acc.balance, acc.currency === 'USD' ? '$' : 'Q')}</p>
        </div>
        <span className="text-2xl">{acc.currency === 'USD' ? '🇺🇸' : '🇬🇹'}</span>
      </div>

      {/* Filter pills */}
      <div className="flex gap-2 px-4 py-2">
        {(['todos','credito','debito'] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className="px-3 py-1 rounded-full text-xs font-medium capitalize transition-all"
            style={{
              backgroundColor: filter === f ? '#02C1D4' : 'white',
              color: filter === f ? 'white' : '#555',
              border: `1px solid ${filter === f ? '#02C1D4' : '#ddd'}`
            }}>
            {f === 'todos' ? 'Todos' : f === 'credito' ? 'Entradas' : 'Salidas'}
          </button>
        ))}
      </div>

      {/* Transactions list */}
      <div className="mx-4 mt-1 rounded-2xl bg-white shadow-sm overflow-hidden">
        {filtered.length === 0 ? (
          <p className="text-center text-gray-400 text-sm py-8">Sin movimientos</p>
        ) : filtered.map((t, i) => (
          <div key={t.id} className={`flex items-center gap-3 px-4 py-3 ${i < filtered.length - 1 ? 'border-b border-gray-50' : ''}`}>
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-50 text-lg shrink-0">
              {t.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate">{t.description}</p>
              <p className="text-xs text-gray-400">{t.date} · {t.time}</p>
              <p className="text-xs text-gray-300 font-mono">{t.ref}</p>
            </div>
            <div className="text-right shrink-0">
              <p className={`text-sm font-semibold ${t.type === 'credit' ? 'text-green-600' : 'text-gray-800'}`}>
                {t.type === 'credit' ? '+' : '-'}{fmt(t.amount)}
              </p>
              <span className="text-xs text-green-500 bg-green-50 px-2 py-0.5 rounded-full">{t.status}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="h-4" />
    </div>
  );
}
