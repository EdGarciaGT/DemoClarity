'use client';
import { useEffect, useState } from 'react';
import { services, accounts, fmt } from '../data/banking';
import type { Screen } from '../page';

declare global { interface Window { clarity?: (...a: unknown[]) => void } }

interface Props { navigate: (s: Screen) => void }

export default function PagosScreen({ navigate }: Props) {
  const [selected, setSelected] = useState<typeof services[0] | null>(null);
  const [acctIdx, setAcctIdx] = useState(0);
  const [refNum, setRefNum] = useState('');
  const [amount, setAmount] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    window.clarity?.('set', 'screen', 'Pagos');
  }, []);

  const selectService = (s: typeof services[0]) => {
    setSelected(s);
    window.clarity?.('set', 'service_selected', s.name);
  };

  const pay = () => {
    window.clarity?.('set', 'payment_completed', selected?.name ?? '');
    setDone(true);
  };

  if (done && selected) return (
    <div className="flex flex-col flex-1 items-center justify-center px-6 gap-5" style={{ backgroundColor: '#F5F7FA' }}>
      <div className="w-20 h-20 rounded-full flex items-center justify-center text-4xl" style={{ backgroundColor: '#E6FCF9' }}>✅</div>
      <div className="text-center">
        <p className="font-bold text-xl" style={{ color: '#003865' }}>¡Pago exitoso!</p>
        <p className="text-gray-500 text-sm mt-1">{selected.name} — Q {amount}</p>
      </div>
      <div className="w-full bg-white rounded-2xl p-4 shadow-sm text-sm space-y-2">
        <Row label="Servicio" value={`${selected.icon} ${selected.name}`} />
        <Row label="Referencia" value={refNum} />
        <Row label="Monto" value={`Q ${amount}`} />
        <Row label="Cuenta" value={accounts[acctIdx].alias} />
        <Row label="Comprobante" value={`PAG${Date.now().toString().slice(-8)}`} />
      </div>
      <button onClick={() => { setDone(false); setSelected(null); setRefNum(''); setAmount(''); }}
        className="w-full h-12 rounded-2xl text-white font-semibold" style={{ backgroundColor: '#003865' }}>
        Nuevo pago
      </button>
    </div>
  );

  return (
    <div className="flex flex-col min-h-full" style={{ backgroundColor: '#F5F7FA' }}>
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-5 pb-4" style={{ backgroundColor: '#003865' }}>
        {selected
          ? <button onClick={() => setSelected(null)} className="text-white text-lg">←</button>
          : <div className="w-6" />}
        <p className="text-white font-semibold text-base flex-1">
          {selected ? `Pagar ${selected.name}` : 'Pago de servicios'}
        </p>
      </div>

      {!selected ? (
        <>
          <p className="text-xs text-gray-400 px-4 pt-4 pb-2">Selecciona el servicio</p>
          <div className="grid grid-cols-4 gap-3 px-4">
            {services.map(s => (
              <button key={s.id} onClick={() => selectService(s)}
                className="flex flex-col items-center gap-1 p-3 rounded-2xl bg-white shadow-sm active:scale-95 transition-transform">
                <span className="text-2xl">{s.icon}</span>
                <span className="text-xs font-medium text-center leading-tight" style={{ color: '#003865' }}>{s.name}</span>
                <span className="text-xs text-gray-400">{s.sub}</span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="flex flex-col gap-4 px-4 mt-4">
          {/* Service card */}
          <div className="bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm">
            <span className="text-3xl">{selected.icon}</span>
            <div>
              <p className="font-bold" style={{ color: '#003865' }}>{selected.name}</p>
              <p className="text-xs text-gray-400">{selected.sub}</p>
            </div>
          </div>

          <Label>Cuenta a debitar</Label>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {accounts.map((a, i) => (
              <button key={a.id} onClick={() => setAcctIdx(i)}
                className="flex flex-col items-start p-3 rounded-xl whitespace-nowrap transition-all"
                style={{ backgroundColor: 'white', border: `2px solid ${i === acctIdx ? '#02C1D4' : 'transparent'}`, minWidth: 130 }}>
                <p className="text-xs font-medium" style={{ color: '#003865' }}>{a.alias}</p>
                <p className="text-xs text-gray-400">{a.number}</p>
                <p className="text-xs font-semibold text-gray-700">{fmt(a.balance, a.currency === 'USD' ? '$' : 'Q')}</p>
              </button>
            ))}
          </div>

          <Label>No. de referencia / NIT</Label>
          <input value={refNum} onChange={e => setRefNum(e.target.value)}
            placeholder="Ej. 123456789"
            className="w-full p-4 rounded-2xl bg-white outline-none text-sm" style={{ border: '2px solid #eee' }} />

          <Label>Monto a pagar</Label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-gray-400">Q</span>
            <input type="number" value={amount} onChange={e => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full pl-8 pr-4 py-4 rounded-2xl bg-white outline-none text-xl font-bold"
              style={{ border: '2px solid #eee', color: '#003865' }} />
          </div>

          <button onClick={pay}
            disabled={!refNum || !amount || parseFloat(amount) <= 0}
            className="w-full h-12 rounded-2xl text-white font-semibold disabled:opacity-40 transition-opacity mt-2"
            style={{ backgroundColor: '#02C1D4' }}>
            Pagar ahora
          </button>
        </div>
      )}
      <div className="h-4" />
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-semibold text-sm" style={{ color: '#003865' }}>{children}</p>;
}
function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-400">{label}</span>
      <span className="font-medium text-gray-800">{value}</span>
    </div>
  );
}
