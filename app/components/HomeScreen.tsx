'use client';
import { useEffect, useState } from 'react';
import { accounts, transactions, fmt } from '../data/banking';
import type { Screen } from '../page';

declare global { interface Window { clarity?: (...a: unknown[]) => void } }
interface Props { navigate: (s: Screen) => void }

export default function HomeScreen({ navigate }: Props) {
  const [showBalance, setShowBalance] = useState(true);

  useEffect(() => { window.clarity?.('set', 'screen', 'Home'); }, []);

  const totalGTQ = accounts.reduce((s, a) => s + (a.currency === 'USD' ? a.balance * 7.8 : a.balance), 0);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Buenos días' : hour < 19 ? 'Buenas tardes' : 'Buenas noches';
  const dateStr = new Date().toLocaleDateString('es-GT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const dateFormatted = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);

  const recent = transactions.slice(0, 6);

  const quickActions = [
    { label: 'Transferir',     icon: '💸', screen: 'transferencias' as Screen },
    { label: 'Pagar servicio', icon: '⚡', screen: 'pagos'           as Screen },
    { label: 'Mis tarjetas',   icon: '💳', screen: 'tarjetas'        as Screen },
    { label: 'Movimientos',    icon: '📊', screen: 'movimientos'     as Screen },
    { label: 'Regalos',        icon: '🎁', screen: 'regalos'         as Screen },
  ];

  return (
    <div className="flex-1 overflow-y-auto" style={{ backgroundColor: '#F0F2F5' }}>
      {/* Top bar */}
      <div className="flex items-center justify-between px-8 py-5 bg-white border-b border-gray-100 sticky top-0 z-10">
        <div>
          <p className="text-gray-500 text-sm">{greeting},</p>
          <p className="font-bold text-xl" style={{ color: '#003865' }}>Edgar García</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400 hidden md:block">{dateFormatted}</span>
          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-base hover:bg-gray-200 transition-colors">🔔</button>
        </div>
      </div>

      <div className="p-6 lg:p-8 max-w-screen-xl mx-auto">

        {/* Stats row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          <div className="md:col-span-1 rounded-2xl p-7 text-white"
            style={{ background: 'linear-gradient(135deg,#003865,#005a9e)' }}>
            <p className="text-blue-200 text-xs mb-1 font-medium uppercase tracking-wide">Patrimonio total</p>
            <div className="flex items-center gap-2 mb-1">
              <p className="text-4xl font-bold">{showBalance ? fmt(totalGTQ) : 'Q ••••••'}</p>
              <button onClick={() => setShowBalance(v => !v)} className="text-blue-200 text-lg opacity-70 hover:opacity-100 ml-1">{showBalance ? '👁' : '🙈'}</button>
            </div>
            <p className="text-blue-200 text-xs">Equivalente estimado en GTQ</p>
          </div>

          {accounts.slice(0, 2).map(a => (
            <div key={a.id} className="bg-white rounded-2xl p-6 border border-gray-200" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
              <div className="flex justify-between items-start mb-4">
                <p className="text-xs text-gray-400 font-medium">{a.type}</p>
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ backgroundColor: '#EBF5FF', color: '#003865' }}>{a.currency}</span>
              </div>
              <p className="font-bold text-2xl mb-1" style={{ color: '#003865' }}>
                {showBalance ? fmt(a.balance, a.currency === 'USD' ? '$' : 'Q') : '••••••'}
              </p>
              <p className="text-xs text-gray-400">{a.alias} · {a.number}</p>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {quickActions.map(a => (
            <button key={a.label} onClick={() => navigate(a.screen)}
              className="bg-white rounded-2xl p-6 flex flex-col items-center gap-3 border border-gray-200 hover:shadow-md hover:-translate-y-0.5 transition-all"
              style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl"
                style={{ backgroundColor: '#EBF5FF' }}>
                {a.icon}
              </div>
              <span className="text-sm font-semibold" style={{ color: '#003865' }}>{a.label}</span>
            </button>
          ))}
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Transactions — 2 cols */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 overflow-hidden"
            style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <p className="font-bold text-base" style={{ color: '#003865' }}>Movimientos recientes</p>
              <button onClick={() => navigate('movimientos')} className="text-sm font-medium hover:opacity-70 transition-opacity" style={{ color: '#02C1D4' }}>
                Ver todos →
              </button>
            </div>
            <div>
              {recent.map((t, i) => (
                <div key={t.id} className={`flex items-center gap-3 px-5 py-4 hover:bg-gray-50 transition-colors ${i < recent.length - 1 ? 'border-b border-gray-50' : ''}`}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 text-lg shrink-0">{t.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{t.description}</p>
                    <p className="text-xs text-gray-400">{t.date} · {t.time}</p>
                  </div>
                  <div className="text-right shrink-0 ml-2">
                    <p className={`text-sm font-bold ${t.type === 'credit' ? 'text-green-600' : 'text-gray-700'}`}>
                      {t.type === 'credit' ? '+' : '-'}{fmt(t.amount)}
                    </p>
                    <span className="text-xs text-green-500">{t.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right panel */}
          <div className="flex flex-col gap-5">
            <div className="bg-white rounded-2xl p-6 border border-gray-200" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <p className="text-xs text-gray-400 mb-2">{accounts[2].type}</p>
              <p className="font-bold text-2xl mb-1" style={{ color: '#003865' }}>
                {showBalance ? fmt(accounts[2].balance, '$') : '$••••••'}
              </p>
              <p className="text-xs text-gray-400">{accounts[2].alias} · {accounts[2].number}</p>
            </div>

            <div className="rounded-2xl p-6 text-white" style={{ background: 'linear-gradient(135deg,#FFB91C,#ff9800)' }}>
              <p className="text-lg font-bold mb-1">🏠 Crédito preaprobado</p>
              <p className="text-sm opacity-90 mb-4">Hasta Q 150,000 a tasa preferencial</p>
              <button className="bg-white text-xs font-bold px-4 py-2 rounded-xl" style={{ color: '#FF9800' }}>
                Solicitar ahora
              </button>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-200" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <p className="font-semibold text-sm mb-2" style={{ color: '#003865' }}>🔒 Tip de seguridad</p>
              <p className="text-xs text-gray-500 leading-relaxed">Nunca compartas tu PIN ni contraseñas con nadie. Banco Demo jamás te los solicitará.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
