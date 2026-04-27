'use client';
import { useEffect, useState } from 'react';
import { accounts, transactions, fmt } from '../data/banking';
import type { Screen } from '../page';

declare global { interface Window { clarity?: (...a: unknown[]) => void } }
interface Props { navigate: (s: Screen) => void }

export default function MovimientosScreen({ navigate: _navigate }: Props) {
  const [acctIdx, setAcctIdx] = useState(0);
  const [filter, setFilter] = useState<'todos' | 'credito' | 'debito'>('todos');
  const acc = accounts[acctIdx];

  useEffect(() => { window.clarity?.('set', 'screen', 'Movimientos'); }, []);

  const all = transactions.filter(t => t.accountId === acc.id);
  const filtered = filter === 'todos' ? all : all.filter(t => t.type === (filter === 'credito' ? 'credit' : 'debit'));

  const credits = all.filter(t => t.type === 'credit').reduce((s, t) => s + t.amount, 0);
  const debits  = all.filter(t => t.type === 'debit').reduce((s, t) => s + t.amount, 0);

  return (
    <div className="flex-1 overflow-y-auto" style={{ backgroundColor: '#F0F2F5' }}>
      <div className="flex items-center justify-between px-8 py-6 bg-white border-b border-gray-100">
        <p className="font-bold text-xl" style={{ color: '#003865' }}>Movimientos</p>
      </div>

      <div className="p-6 lg:p-8 max-w-screen-xl mx-auto">
        {/* Account selector */}
        <div className="flex gap-4 mb-8 flex-wrap">
          {accounts.map((a, i) => (
            <button key={a.id} onClick={() => setAcctIdx(i)}
              className="px-5 py-2.5 rounded-xl text-sm font-medium transition-all border"
              style={{
                backgroundColor: i === acctIdx ? '#003865' : 'white',
                color: i === acctIdx ? 'white' : '#003865',
                borderColor: i === acctIdx ? '#003865' : '#E5E7EB',
              }}>
              {a.alias} — {a.number}
            </button>
          ))}
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 border border-gray-200" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
            <p className="text-xs text-gray-400 mb-1">Saldo disponible</p>
            <p className="text-2xl font-bold" style={{ color: '#003865' }}>{fmt(acc.balance, acc.currency === 'USD' ? '$' : 'Q')}</p>
            <p className="text-xs text-gray-400 mt-1">{acc.type}</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-200" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
            <p className="text-xs text-gray-400 mb-1">Total entradas</p>
            <p className="text-2xl font-bold text-green-600">+{fmt(credits)}</p>
            <p className="text-xs text-gray-400 mt-1">{all.filter(t => t.type === 'credit').length} transacciones</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-200" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
            <p className="text-xs text-gray-400 mb-1">Total salidas</p>
            <p className="text-2xl font-bold text-red-500">-{fmt(debits)}</p>
            <p className="text-xs text-gray-400 mt-1">{all.filter(t => t.type === 'debit').length} transacciones</p>
          </div>
        </div>

        {/* Filters + table */}
        <div className="bg-white rounded-2xl overflow-hidden border border-gray-200" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
          <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-50">
            <p className="font-bold text-base flex-1" style={{ color: '#003865' }}>Historial de transacciones</p>
            {(['todos','credito','debito'] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className="px-4 py-1.5 rounded-xl text-xs font-medium transition-all border"
                style={{
                  backgroundColor: filter === f ? '#02C1D4' : 'transparent',
                  color: filter === f ? 'white' : '#6B7280',
                  borderColor: filter === f ? '#02C1D4' : '#E5E7EB',
                }}>
                {f === 'todos' ? 'Todos' : f === 'credito' ? 'Entradas' : 'Salidas'}
              </button>
            ))}
          </div>

          {/* Table header */}
          <div className="grid grid-cols-5 px-6 py-3 bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-400">
            <span className="col-span-2">Descripción</span>
            <span>Fecha</span>
            <span>Referencia</span>
            <span className="text-right">Monto</span>
          </div>

          {filtered.length === 0 ? (
            <p className="text-center text-gray-400 text-sm py-12">Sin movimientos para este filtro</p>
          ) : filtered.map((t, i) => (
            <div key={t.id} className={`grid grid-cols-5 items-center px-6 py-4 hover:bg-gray-50 transition-colors ${i < filtered.length - 1 ? 'border-b border-gray-50' : ''}`}>
              <div className="col-span-2 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-base shrink-0">{t.icon}</div>
                <div>
                  <p className="text-sm font-medium text-gray-800">{t.description}</p>
                  <span className="text-xs text-green-500 bg-green-50 px-2 py-0.5 rounded-full">{t.status}</span>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">{t.date}</p>
                <p className="text-xs text-gray-400">{t.time}</p>
              </div>
              <p className="text-xs font-mono text-gray-400">{t.ref}</p>
              <p className={`text-sm font-bold text-right ${t.type === 'credit' ? 'text-green-600' : 'text-gray-800'}`}>
                {t.type === 'credit' ? '+' : '-'}{fmt(t.amount)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
