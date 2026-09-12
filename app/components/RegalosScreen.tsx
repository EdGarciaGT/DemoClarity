'use client';
import { useEffect, useMemo, useState } from 'react';
import { initialGifts, initialGiftMovements, giftCategories, type GiftItem, type GiftCategory, type GiftMovement } from '../data/gifts';
import { fmt } from '../data/banking';
import type { Screen } from '../page';

declare global { interface Window { clarity?: (...a: unknown[]) => void } }
interface Props { navigate: (s: Screen) => void }

type StockFilter = 'todos' | 'bajo' | 'agotado';

const emptyForm = { name: '', category: giftCategories[0] as GiftCategory, icon: '🎁', stock: '', minStock: '', pointsCost: '', unitCost: '' };

export default function RegalosScreen({ navigate: _navigate }: Props) {
  const [gifts, setGifts] = useState<GiftItem[]>(initialGifts);
  const [movements, setMovements] = useState<GiftMovement[]>(initialGiftMovements);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<GiftCategory | 'todas'>('todas');
  const [stockFilter, setStockFilter] = useState<StockFilter>('todos');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => { window.clarity?.('set', 'screen', 'Regalos'); }, []);

  const stockStatus = (g: GiftItem): StockFilter | 'ok' =>
    g.stock === 0 ? 'agotado' : g.stock <= g.minStock ? 'bajo' : 'ok';

  const filtered = useMemo(() => gifts.filter(g => {
    const matchesSearch = g.name.toLowerCase().includes(search.toLowerCase()) || g.sku.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'todas' || g.category === category;
    const matchesStock = stockFilter === 'todos' || stockStatus(g) === stockFilter;
    return matchesSearch && matchesCategory && matchesStock;
  }), [gifts, search, category, stockFilter]);

  const totalItems = gifts.length;
  const totalUnits = gifts.reduce((s, g) => s + g.stock, 0);
  const lowStockCount = gifts.filter(g => stockStatus(g) === 'bajo').length;
  const outOfStockCount = gifts.filter(g => stockStatus(g) === 'agotado').length;
  const totalValue = gifts.reduce((s, g) => s + g.stock * g.unitCost, 0);

  const adjustStock = (gift: GiftItem, delta: number) => {
    if (gift.stock + delta < 0) return;
    setGifts(gs => gs.map(g => g.id === gift.id ? { ...g, stock: g.stock + delta } : g));
    setMovements(ms => [{
      id: `m${Date.now()}`,
      giftId: gift.id,
      type: delta > 0 ? 'entrada' : 'salida',
      qty: Math.abs(delta),
      reason: delta > 0 ? 'Ajuste manual — entrada' : 'Ajuste manual — salida',
      date: 'Hoy',
      time: new Date().toLocaleTimeString('es-GT', { hour: '2-digit', minute: '2-digit' }),
    }, ...ms]);
    window.clarity?.('set', 'gift_stock_adjusted', gift.sku);
  };

  const addGift = () => {
    if (!form.name.trim() || !form.stock || !form.minStock || !form.pointsCost || !form.unitCost) return;
    const gift: GiftItem = {
      id: `g${Date.now()}`,
      name: form.name.trim(),
      category: form.category,
      icon: form.icon || '🎁',
      sku: `REG-${String(gifts.length + 1).padStart(3, '0')}`,
      stock: parseInt(form.stock, 10),
      minStock: parseInt(form.minStock, 10),
      pointsCost: parseInt(form.pointsCost, 10),
      unitCost: parseFloat(form.unitCost),
      status: 'activo',
    };
    setGifts(gs => [...gs, gift]);
    window.clarity?.('set', 'gift_created', gift.sku);
    setForm(emptyForm);
    setShowForm(false);
  };

  return (
    <div className="flex-1 overflow-y-auto" style={{ backgroundColor: '#F0F2F5' }}>
      <div className="flex items-center justify-between px-8 py-6 bg-white border-b border-gray-100">
        <p className="font-bold text-xl" style={{ color: '#003865' }}>🎁 Inventario de Regalos</p>
        <button onClick={() => setShowForm(v => !v)}
          className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: '#02C1D4' }}>
          {showForm ? 'Cancelar' : '+ Nuevo artículo'}
        </button>
      </div>

      <div className="p-6 lg:p-8 max-w-screen-xl mx-auto">
        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <Stat label="Artículos" value={String(totalItems)} />
          <Stat label="Unidades en stock" value={String(totalUnits)} />
          <Stat label="Stock bajo" value={String(lowStockCount)} accent="#F59E0B" />
          <Stat label="Agotados" value={String(outOfStockCount)} accent="#EF4444" />
          <Stat label="Valor inventario" value={fmt(totalValue)} />
        </div>

        {/* Add form */}
        {showForm && (
          <div className="bg-white rounded-2xl p-6 mb-8 border border-gray-200" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
            <p className="font-bold text-base mb-5" style={{ color: '#003865' }}>Nuevo artículo de inventario</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
              <Field label="Nombre">
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="Ej. Gorra deportiva" className="w-full p-3 rounded-xl border-2 outline-none text-sm focus:border-blue-400 transition-colors" style={{ borderColor: '#E5E7EB' }} />
              </Field>
              <Field label="Categoría">
                <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value as GiftCategory }))}
                  className="w-full p-3 rounded-xl border-2 outline-none text-sm focus:border-blue-400 transition-colors" style={{ borderColor: '#E5E7EB' }}>
                  {giftCategories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </Field>
              <Field label="Ícono (emoji)">
                <input value={form.icon} onChange={e => setForm(f => ({ ...f, icon: e.target.value }))}
                  placeholder="🎁" className="w-full p-3 rounded-xl border-2 outline-none text-sm focus:border-blue-400 transition-colors" style={{ borderColor: '#E5E7EB' }} />
              </Field>
              <Field label="Stock inicial">
                <input type="number" value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))}
                  placeholder="0" className="w-full p-3 rounded-xl border-2 outline-none text-sm focus:border-blue-400 transition-colors" style={{ borderColor: '#E5E7EB' }} />
              </Field>
              <Field label="Stock mínimo">
                <input type="number" value={form.minStock} onChange={e => setForm(f => ({ ...f, minStock: e.target.value }))}
                  placeholder="0" className="w-full p-3 rounded-xl border-2 outline-none text-sm focus:border-blue-400 transition-colors" style={{ borderColor: '#E5E7EB' }} />
              </Field>
              <Field label="Costo unitario (Q)">
                <input type="number" value={form.unitCost} onChange={e => setForm(f => ({ ...f, unitCost: e.target.value }))}
                  placeholder="0.00" className="w-full p-3 rounded-xl border-2 outline-none text-sm focus:border-blue-400 transition-colors" style={{ borderColor: '#E5E7EB' }} />
              </Field>
              <Field label="Costo en puntos">
                <input type="number" value={form.pointsCost} onChange={e => setForm(f => ({ ...f, pointsCost: e.target.value }))}
                  placeholder="0" className="w-full p-3 rounded-xl border-2 outline-none text-sm focus:border-blue-400 transition-colors" style={{ borderColor: '#E5E7EB' }} />
              </Field>
            </div>
            <button onClick={addGift}
              disabled={!form.name.trim() || !form.stock || !form.minStock || !form.pointsCost || !form.unitCost}
              className="px-6 py-2.5 rounded-xl text-white font-semibold text-sm disabled:opacity-40 transition-opacity"
              style={{ backgroundColor: '#003865' }}>
              Guardar artículo
            </button>
          </div>
        )}

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por nombre o SKU..."
            className="flex-1 min-w-[220px] p-3 rounded-xl border-2 outline-none text-sm focus:border-blue-400 transition-colors" style={{ borderColor: '#E5E7EB' }} />
          <select value={category} onChange={e => setCategory(e.target.value as GiftCategory | 'todas')}
            className="p-3 rounded-xl border-2 outline-none text-sm" style={{ borderColor: '#E5E7EB', color: '#003865' }}>
            <option value="todas">Todas las categorías</option>
            {giftCategories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {(['todos', 'bajo', 'agotado'] as const).map(f => (
            <button key={f} onClick={() => setStockFilter(f)}
              className="px-4 py-2.5 rounded-xl text-xs font-medium transition-all border"
              style={{
                backgroundColor: stockFilter === f ? '#02C1D4' : 'transparent',
                color: stockFilter === f ? 'white' : '#6B7280',
                borderColor: stockFilter === f ? '#02C1D4' : '#E5E7EB',
              }}>
              {f === 'todos' ? 'Todos' : f === 'bajo' ? 'Stock bajo' : 'Agotados'}
            </button>
          ))}
        </div>

        {/* Inventory table */}
        <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 mb-8" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
          <div className="grid grid-cols-3 md:grid-cols-7 px-6 py-3 bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-400">
            <span className="md:col-span-2">Artículo</span>
            <span className="hidden md:block">Categoría</span>
            <span className="hidden md:block">Puntos</span>
            <span className="hidden md:block">Costo</span>
            <span>Estado</span>
            <span className="text-right">Stock</span>
          </div>

          {filtered.length === 0 ? (
            <p className="text-center text-gray-400 text-sm py-12">Sin artículos para este filtro</p>
          ) : filtered.map((g, i) => {
            const status = stockStatus(g);
            return (
              <div key={g.id} className={`grid grid-cols-3 md:grid-cols-7 items-center px-6 py-4 hover:bg-gray-50 transition-colors ${i < filtered.length - 1 ? 'border-b border-gray-50' : ''}`}>
                <div className="md:col-span-2 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-lg shrink-0">{g.icon}</div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{g.name}</p>
                    <p className="text-xs text-gray-400 font-mono">{g.sku}</p>
                  </div>
                </div>
                <p className="hidden md:block text-sm text-gray-600">{g.category}</p>
                <p className="hidden md:block text-sm text-gray-600">{g.pointsCost.toLocaleString('es-GT')} pts</p>
                <p className="hidden md:block text-sm text-gray-600">{fmt(g.unitCost)}</p>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full w-fit"
                  style={{
                    backgroundColor: status === 'agotado' ? '#FEF2F2' : status === 'bajo' ? '#FFFBEB' : '#F0FDF4',
                    color: status === 'agotado' ? '#EF4444' : status === 'bajo' ? '#F59E0B' : '#22C55E',
                  }}>
                  {status === 'agotado' ? 'Agotado' : status === 'bajo' ? 'Stock bajo' : 'Normal'}
                </span>
                <div className="flex items-center justify-end gap-2">
                  <button onClick={() => adjustStock(g, -1)} disabled={g.stock === 0}
                    className="w-7 h-7 rounded-lg border text-sm font-bold disabled:opacity-30 transition-colors hover:bg-gray-100"
                    style={{ borderColor: '#E5E7EB', color: '#003865' }}>−</button>
                  <span className="text-sm font-bold w-8 text-center" style={{ color: '#003865' }}>{g.stock}</span>
                  <button onClick={() => adjustStock(g, 1)}
                    className="w-7 h-7 rounded-lg border text-sm font-bold transition-colors hover:bg-gray-100"
                    style={{ borderColor: '#E5E7EB', color: '#003865' }}>+</button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Movement history */}
        <div className="bg-white rounded-2xl overflow-hidden border border-gray-200" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
          <div className="px-6 py-4 border-b border-gray-50">
            <p className="font-bold text-base" style={{ color: '#003865' }}>Movimientos de inventario</p>
          </div>
          {movements.slice(0, 8).map((m, i) => {
            const gift = gifts.find(g => g.id === m.giftId);
            return (
              <div key={m.id} className={`flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors ${i < Math.min(movements.length, 8) - 1 ? 'border-b border-gray-50' : ''}`}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 text-lg shrink-0">{gift?.icon ?? '🎁'}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{gift?.name ?? 'Artículo eliminado'}</p>
                  <p className="text-xs text-gray-400">{m.reason} · {m.date} {m.time}</p>
                </div>
                <p className={`text-sm font-bold ${m.type === 'entrada' ? 'text-green-600' : 'text-gray-700'}`}>
                  {m.type === 'entrada' ? '+' : '-'}{m.qty}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-200" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
      <p className="text-xs text-gray-400 mb-1">{label}</p>
      <p className="text-xl font-bold" style={{ color: accent ?? '#003865' }}>{value}</p>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-semibold mb-2" style={{ color: '#003865' }}>{label}</label>
      {children}
    </div>
  );
}
