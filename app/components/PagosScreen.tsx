'use client';
import { useEffect, useState } from 'react';
import { services, accounts, fmt } from '../data/banking';
import type { Screen } from '../page';

declare global { interface Window { clarity?: (...a: unknown[]) => void } }
interface Props { navigate: (s: Screen) => void }

export default function PagosScreen({ navigate: _navigate }: Props) {
  const [selected, setSelected] = useState<typeof services[0] | null>(null);
  const [acctIdx, setAcctIdx] = useState(0);
  const [refNum, setRefNum] = useState('');
  const [amount, setAmount] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => { window.clarity?.('set', 'screen', 'Pagos'); }, []);

  const selectService = (s: typeof services[0]) => {
    setSelected(s);
    window.clarity?.('set', 'service_selected', s.name);
  };

  const pay = () => { window.clarity?.('set', 'payment_completed', selected?.name ?? ''); setDone(true); };
  const reset = () => { setDone(false); setSelected(null); setRefNum(''); setAmount(''); };

  if (done && selected) return (
    <div className="flex-1 overflow-y-auto" style={{ backgroundColor: '#F0F2F5' }}>
      <div className="px-8 py-6 bg-white border-b border-gray-100">
        <p className="font-bold text-xl" style={{ color: '#003865' }}>Pago de servicios</p>
      </div>
      <div className="p-6 lg:p-8 flex justify-center">
        <div className="bg-white rounded-2xl p-10 w-full max-w-md text-center border border-gray-200" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
          <div className="w-20 h-20 rounded-full flex items-center justify-center text-4xl mx-auto mb-6" style={{ backgroundColor: '#E6FCF9' }}>✅</div>
          <p className="font-bold text-2xl mb-2" style={{ color: '#003865' }}>¡Pago realizado!</p>
          <p className="text-gray-500 mb-7">{selected.name} — Q {amount}</p>
          <div className="text-left mb-8 border rounded-xl overflow-hidden border-gray-100">
            <SRow label="Servicio" value={`${selected.icon} ${selected.name}`} />
            <SRow label="Referencia" value={refNum} />
            <SRow label="Monto pagado" value={`Q ${amount}`} large />
            <SRow label="Cuenta debitada" value={accounts[acctIdx].alias} />
            <SRow label="No. comprobante" value={`PAG${Date.now().toString().slice(-8)}`} />
          </div>
          <button onClick={reset} className="w-full h-12 rounded-2xl text-white font-semibold" style={{ backgroundColor: '#003865' }}>
            Nuevo pago
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex-1 overflow-y-auto" style={{ backgroundColor: '#F0F2F5' }}>
      <div className="px-8 py-6 bg-white border-b border-gray-100">
        <p className="font-bold text-xl" style={{ color: '#003865' }}>Pago de servicios</p>
      </div>

      <div className="p-6 lg:p-8 max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Services grid */}
          <div>
            <p className="font-semibold text-base mb-5" style={{ color: '#003865' }}>
              {selected ? '✓ Servicio seleccionado' : 'Selecciona el servicio a pagar'}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {services.map(s => (
                <button key={s.id} onClick={() => selectService(s)}
                  className="flex flex-col items-center gap-3 p-5 rounded-2xl border-2 transition-all hover:border-blue-200 hover:shadow-sm"
                  style={{
                    borderColor: selected?.id === s.id ? '#02C1D4' : '#E5E7EB',
                    backgroundColor: selected?.id === s.id ? '#F0FBFC' : 'white',
                  }}>
                  <span className="text-3xl">{s.icon}</span>
                  <span className="text-sm font-semibold text-center leading-tight" style={{ color: '#003865' }}>{s.name}</span>
                  <span className="text-xs text-gray-400">{s.sub}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Payment form */}
          <div>
            <p className="font-semibold text-base mb-5" style={{ color: '#003865' }}>Datos del pago</p>
            <div className="bg-white rounded-2xl p-7 space-y-6 border border-gray-200" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
              {selected ? (
                <div className="flex items-center gap-3 p-4 rounded-xl" style={{ backgroundColor: '#F0FBFC' }}>
                  <span className="text-2xl">{selected.icon}</span>
                  <div>
                    <p className="font-bold text-sm" style={{ color: '#003865' }}>{selected.name}</p>
                    <p className="text-xs text-gray-400">{selected.sub}</p>
                  </div>
                </div>
              ) : (
                <div className="p-5 rounded-xl bg-gray-50 text-center text-sm text-gray-400">
                  Selecciona un servicio para continuar
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold mb-3" style={{ color: '#003865' }}>Cuenta a debitar</label>
                <div className="flex flex-col gap-3">
                  {accounts.map((a, i) => (
                    <button key={a.id} onClick={() => setAcctIdx(i)}
                      className="flex items-center justify-between p-4 rounded-xl border-2 text-left transition-all"
                      style={{ borderColor: i === acctIdx ? '#02C1D4' : '#E5E7EB', backgroundColor: i === acctIdx ? '#F0FBFC' : 'transparent' }}>
                      <div>
                        <p className="text-sm font-medium" style={{ color: '#003865' }}>{a.alias}</p>
                        <p className="text-xs text-gray-400">{a.number}</p>
                      </div>
                      <p className="text-sm font-semibold text-gray-700">{fmt(a.balance, a.currency === 'USD' ? '$' : 'Q')}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#003865' }}>No. de referencia / NIT</label>
                <input value={refNum} onChange={e => setRefNum(e.target.value)} placeholder="Ej. 123456789"
                  className="w-full p-3 rounded-xl border-2 outline-none text-sm focus:border-blue-400 transition-colors"
                  style={{ borderColor: '#E5E7EB' }} />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#003865' }}>Monto a pagar</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-gray-400">Q</span>
                  <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00"
                    className="w-full pl-8 pr-4 py-3 rounded-xl border-2 outline-none text-xl font-bold focus:border-blue-400 transition-colors"
                    style={{ borderColor: '#E5E7EB', color: '#003865' }} />
                </div>
              </div>

              <button onClick={pay}
                disabled={!selected || !refNum || !amount || parseFloat(amount) <= 0}
                className="w-full h-12 rounded-xl text-white font-semibold disabled:opacity-40 transition-opacity"
                style={{ backgroundColor: '#02C1D4' }}>
                Pagar ahora
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SRow({ label, value, large }: { label: string; value: string; large?: boolean }) {
  return (
    <div className="flex justify-between items-center px-4 py-3 border-b border-gray-50 last:border-0">
      <span className="text-sm text-gray-400">{label}</span>
      <span className={`font-semibold ${large ? 'text-base' : 'text-sm'} text-gray-800`}>{value}</span>
    </div>
  );
}
