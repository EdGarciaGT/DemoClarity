'use client';
import { useEffect } from 'react';
import { accounts, cards, fmt } from '../data/banking';
import type { Screen } from '../page';

declare global { interface Window { clarity?: (...a: unknown[]) => void } }
interface Props { navigate: (s: Screen) => void }

const totalBalance = accounts.reduce((s, a) => s + (a.currency === 'USD' ? a.balance * 7.8 : a.balance), 0);

export default function PerfilScreen({ navigate: _navigate }: Props) {
  useEffect(() => { window.clarity?.('set', 'screen', 'Perfil'); }, []);

  const settings = [
    { icon: '🔑', label: 'Cambiar PIN',            sub: 'Última modificación hace 30 días',  action: 'Cambiar' },
    { icon: '👆', label: 'Biometría',               sub: 'Huella dactilar vinculada',          badge: 'Activo' },
    { icon: '🔔', label: 'Notificaciones',          sub: 'Push y SMS habilitados',             badge: 'Activo' },
    { icon: '📱', label: 'Dispositivos vinculados', sub: '2 dispositivos activos',             action: 'Gestionar' },
    { icon: '🌐', label: 'Idioma y región',         sub: 'Español — Guatemala',                action: 'Cambiar' },
    { icon: '🌙', label: 'Apariencia',              sub: 'Tema claro',                         action: 'Cambiar' },
  ];

  return (
    <div className="flex-1 overflow-y-auto" style={{ backgroundColor: '#F0F2F5' }}>
      <div className="px-8 py-6 bg-white border-b border-gray-100">
        <p className="font-bold text-xl" style={{ color: '#003865' }}>Mi Perfil</p>
      </div>

      <div className="p-6 lg:p-8 max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left — user card */}
          <div className="flex flex-col gap-6">
            {/* Profile card */}
            <div className="bg-white rounded-2xl p-7 border border-gray-200" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white shrink-0"
                  style={{ backgroundColor: '#003865' }}>EG</div>
                <div>
                  <p className="font-bold text-base" style={{ color: '#003865' }}>Edgar R. García</p>
                  <p className="text-sm text-gray-400">Cliente desde 2018</p>
                  <span className="inline-block text-xs px-2 py-0.5 rounded-full font-semibold mt-1" style={{ backgroundColor: '#FFF8E6', color: '#FFB91C' }}>
                    ⭐ Premium
                  </span>
                </div>
              </div>
              <div className="space-y-3 text-sm border-t border-gray-50 pt-5">
                <div className="flex items-center gap-2 text-gray-600"><span>📧</span> edgarrafael.garciaflores@gmail.com</div>
                <div className="flex items-center gap-2 text-gray-600"><span>📞</span> +502 5555-1234</div>
                <div className="flex items-center gap-2 text-gray-600"><span>📍</span> Guatemala, GT</div>
              </div>
            </div>

            {/* Patrimony */}
            <div className="rounded-2xl p-7 text-white" style={{ background: 'linear-gradient(135deg,#003865,#005a9e)' }}>
              <p className="text-blue-200 text-xs mb-1">Patrimonio estimado</p>
              <p className="text-3xl font-bold">{fmt(totalBalance)}</p>
              <div className="flex gap-6 mt-5">
                <div>
                  <p className="text-blue-200 text-xs">Cuentas</p>
                  <p className="text-white font-bold">{accounts.length}</p>
                </div>
                <div>
                  <p className="text-blue-200 text-xs">Tarjetas</p>
                  <p className="text-white font-bold">{cards.length}</p>
                </div>
                <div>
                  <p className="text-blue-200 text-xs">Nivel</p>
                  <p className="font-bold" style={{ color: '#FFB91C' }}>Premium</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — products + settings */}
          <div className="lg:col-span-2 flex flex-col gap-7">
            {/* Products */}
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-200" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
              <div className="px-6 py-5 border-b border-gray-50">
                <p className="font-bold text-base" style={{ color: '#003865' }}>Mis productos</p>
              </div>
              <div className="divide-y divide-gray-50">
                {accounts.map(a => (
                  <div key={a.id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-xs shrink-0"
                      style={{ backgroundColor: '#003865' }}>{a.currency}</div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-800">{a.alias}</p>
                      <p className="text-xs text-gray-400">{a.type} · {a.number}</p>
                    </div>
                    <p className="font-bold text-sm" style={{ color: '#003865' }}>{fmt(a.balance, a.currency === 'USD' ? '$' : 'Q')}</p>
                  </div>
                ))}
                {cards.map(c => (
                  <div key={c.id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-xs shrink-0 bg-gradient-to-br ${c.bg}`}>💳</div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-800">{c.type}</p>
                      <p className="text-xs text-gray-400">{c.number} · Vence {c.expiry}</p>
                    </div>
                    {c.limit > 0 && <p className="text-xs text-gray-400">Límite: {fmt(c.limit)}</p>}
                  </div>
                ))}
              </div>
            </div>

            {/* Settings */}
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-200" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
              <div className="px-6 py-5 border-b border-gray-50">
                <p className="font-bold text-base" style={{ color: '#003865' }}>Configuración y seguridad</p>
              </div>
              <div className="divide-y divide-gray-50">
                {settings.map(s => (
                  <div key={s.label} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors cursor-pointer">
                    <span className="text-xl shrink-0">{s.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-800">{s.label}</p>
                      <p className="text-xs text-gray-400">{s.sub}</p>
                    </div>
                    {s.badge
                      ? <span className="text-xs text-green-500 bg-green-50 px-2.5 py-1 rounded-full font-medium">{s.badge}</span>
                      : s.action
                      ? <button className="text-xs font-medium hover:opacity-70 transition-opacity" style={{ color: '#02C1D4' }}>{s.action} →</button>
                      : <span className="text-gray-300">›</span>}
                  </div>
                ))}
              </div>
            </div>

            {/* Support */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { icon: '💬', label: 'Chat en línea',    sub: 'Disponible 24/7' },
                { icon: '📞', label: '1801-123-4567',    sub: 'Línea bancaria' },
                { icon: '❓', label: 'Centro de ayuda',  sub: 'Preguntas frecuentes' },
              ].map(item => (
                <button key={item.label} className="bg-white rounded-2xl p-5 text-left hover:shadow-md transition-shadow border border-gray-200" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
                  <span className="text-2xl">{item.icon}</span>
                  <p className="text-sm font-semibold mt-3" style={{ color: '#003865' }}>{item.label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{item.sub}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
