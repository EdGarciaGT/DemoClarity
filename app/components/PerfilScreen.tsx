'use client';
import { useEffect } from 'react';
import { accounts, cards, fmt } from '../data/banking';
import type { Screen } from '../page';

declare global { interface Window { clarity?: (...a: unknown[]) => void } }

interface Props { navigate: (s: Screen) => void }

const totalBalance = accounts.reduce((s, a) => s + (a.currency === 'USD' ? a.balance * 7.8 : a.balance), 0);

export default function PerfilScreen({ navigate }: Props) {
  useEffect(() => {
    window.clarity?.('set', 'screen', 'Perfil');
  }, []);

  const sections = [
    {
      title: 'Seguridad',
      items: [
        { icon: '🔑', label: 'Cambiar PIN', sub: 'Última modificación hace 30 días' },
        { icon: '👆', label: 'Biometría', sub: 'Huella dactilar activada', badge: 'Activo' },
        { icon: '🔔', label: 'Notificaciones', sub: 'Push y SMS habilitados', badge: 'Activo' },
      ]
    },
    {
      title: 'Configuración',
      items: [
        { icon: '🌐', label: 'Idioma', sub: 'Español' },
        { icon: '🌙', label: 'Tema', sub: 'Claro' },
        { icon: '📱', label: 'Dispositivos vinculados', sub: '2 dispositivos' },
      ]
    },
    {
      title: 'Soporte',
      items: [
        { icon: '💬', label: 'Chat en línea', sub: 'Disponible 24/7' },
        { icon: '📞', label: 'Línea bancaria', sub: '1801-123-4567' },
        { icon: '❓', label: 'Preguntas frecuentes', sub: 'Centro de ayuda' },
      ]
    },
  ];

  return (
    <div className="flex flex-col min-h-full" style={{ backgroundColor: '#F5F7FA' }}>
      {/* Header */}
      <div className="px-4 pt-5 pb-6" style={{ background: 'linear-gradient(135deg,#003865,#005a9e)' }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl font-bold text-white"
            style={{ backgroundColor: '#02C1D4' }}>EG</div>
          <div>
            <p className="text-white font-bold text-base">Edgar R. García</p>
            <p className="text-blue-200 text-xs">Cliente Premium · Desde 2018</p>
            <p className="text-blue-200 text-xs">edgarrafael.garciaflores@gmail.com</p>
          </div>
        </div>
        {/* Patrimonio */}
        <div className="bg-white/10 rounded-2xl p-4">
          <p className="text-blue-200 text-xs mb-2">Patrimonio total estimado</p>
          <p className="text-white font-bold text-2xl">{fmt(totalBalance)}</p>
          <div className="flex gap-4 mt-3">
            <div>
              <p className="text-blue-200 text-xs">Cuentas</p>
              <p className="text-white text-sm font-semibold">{accounts.length}</p>
            </div>
            <div>
              <p className="text-blue-200 text-xs">Tarjetas</p>
              <p className="text-white text-sm font-semibold">{cards.length}</p>
            </div>
            <div>
              <p className="text-blue-200 text-xs">Nivel</p>
              <p className="text-sm font-semibold" style={{ color: '#FFB91C' }}>Premium</p>
            </div>
          </div>
        </div>
      </div>

      {/* Products quick list */}
      <div className="mx-4 mt-4 bg-white rounded-2xl shadow-sm overflow-hidden">
        <p className="text-xs font-semibold text-gray-400 px-4 pt-3 pb-1 uppercase tracking-wider">Mis productos</p>
        {accounts.map((a, i) => (
          <div key={a.id} className={`flex items-center gap-3 px-4 py-3 ${i < accounts.length - 1 ? 'border-b border-gray-50' : ''}`}>
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
              style={{ backgroundColor: '#003865' }}>{a.currency}</div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-800">{a.alias}</p>
              <p className="text-xs text-gray-400">{a.type} · {a.number}</p>
            </div>
            <p className="text-sm font-semibold" style={{ color: '#003865' }}>{fmt(a.balance, a.currency === 'USD' ? '$' : 'Q')}</p>
          </div>
        ))}
      </div>

      {/* Settings sections */}
      {sections.map(sec => (
        <div key={sec.title} className="mx-4 mt-4 bg-white rounded-2xl shadow-sm overflow-hidden">
          <p className="text-xs font-semibold text-gray-400 px-4 pt-3 pb-1 uppercase tracking-wider">{sec.title}</p>
          {sec.items.map((item, i) => (
            <button key={item.label} className={`w-full flex items-center gap-3 px-4 py-3 text-left active:bg-gray-50 ${i < sec.items.length - 1 ? 'border-b border-gray-50' : ''}`}>
              <span className="text-xl shrink-0">{item.icon}</span>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">{item.label}</p>
                <p className="text-xs text-gray-400">{item.sub}</p>
              </div>
              {item.badge
                ? <span className="text-xs text-green-500 bg-green-50 px-2 py-0.5 rounded-full">{item.badge}</span>
                : <span className="text-gray-300 text-sm">›</span>}
            </button>
          ))}
        </div>
      ))}

      {/* Logout */}
      <div className="mx-4 mt-4 mb-4">
        <button onClick={() => window.location.reload()}
          className="w-full h-12 rounded-2xl font-semibold text-sm transition-opacity active:opacity-70"
          style={{ backgroundColor: '#FFF0F0', color: '#EF4444', border: '1px solid #FFC9C9' }}>
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}
