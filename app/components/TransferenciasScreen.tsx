'use client';
import { useEffect, useState } from 'react';
import { accounts, fmt } from '../data/banking';
import type { Screen } from '../page';

declare global { interface Window { clarity?: (...a: unknown[]) => void } }
interface Props { navigate: (s: Screen) => void }

const BANKS = ['Banco Demo','Banrural','BAC Credomatic','G&T Continental','Banco Agromercantil','Industrial'];

export default function TransferenciasScreen({ navigate: _navigate }: Props) {
  const [step, setStep] = useState(1);
  const [fromIdx, setFromIdx] = useState(0);
  const [toBank, setToBank] = useState('');
  const [toAcct, setToAcct] = useState('');
  const [amount, setAmount] = useState('');
  const [concept, setConcept] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    window.clarity?.('set', 'screen', 'Transferencias');
    window.clarity?.('set', 'transfer_step', '1');
  }, []);

  const next = () => { const ns = step + 1; setStep(ns); window.clarity?.('set', 'transfer_step', String(ns)); };
  const back = () => step > 1 && setStep(s => s - 1);
  const confirm = () => { window.clarity?.('set', 'transfer_completed', 'true'); setDone(true); };
  const reset = () => { setDone(false); setStep(1); setAmount(''); setToAcct(''); setToBank(''); setConcept(''); };

  const steps = ['Cuenta origen', 'Cuenta destino', 'Monto', 'Confirmar'];

  if (done) return (
    <div className="flex-1 overflow-y-auto" style={{ backgroundColor: '#F0F2F5' }}>
      <div className="flex items-center justify-between px-8 py-5 bg-white border-b border-gray-100">
        <p className="font-bold text-lg" style={{ color: '#003865' }}>Transferencias</p>
      </div>
      <div className="p-8 flex justify-center">
        <div className="bg-white rounded-2xl p-10 w-full max-w-md text-center border border-gray-200" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
          <div className="w-20 h-20 rounded-full flex items-center justify-center text-4xl mx-auto mb-5" style={{ backgroundColor: '#E6FCF9' }}>✅</div>
          <p className="font-bold text-2xl mb-2" style={{ color: '#003865' }}>¡Transferencia exitosa!</p>
          <p className="text-gray-500 mb-6">Q {amount} enviados correctamente</p>
          <div className="text-left space-y-3 mb-8 border-t border-gray-50 pt-5">
            <Row label="Cuenta origen" value={accounts[fromIdx].alias} />
            <Row label="Banco destino" value={toBank} />
            <Row label="Cuenta destino" value={toAcct} />
            <Row label="Monto" value={`Q ${amount}`} />
            {concept && <Row label="Concepto" value={concept} />}
            <Row label="No. de referencia" value={`TRF${Date.now().toString().slice(-8)}`} />
          </div>
          <button onClick={reset} className="w-full h-12 rounded-2xl text-white font-semibold" style={{ backgroundColor: '#003865' }}>
            Nueva transferencia
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex-1 overflow-y-auto" style={{ backgroundColor: '#F0F2F5' }}>
      <div className="flex items-center justify-between px-8 py-5 bg-white border-b border-gray-100">
        <p className="font-bold text-lg" style={{ color: '#003865' }}>Transferencias</p>
      </div>

      <div className="p-8">
        <div className="max-w-3xl mx-auto">
          {/* Stepper */}
          <div className="flex items-center mb-8">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all"
                    style={{
                      backgroundColor: i + 1 < step ? '#02C1D4' : i + 1 === step ? '#003865' : '#E5E7EB',
                      color: i + 1 <= step ? 'white' : '#9CA3AF',
                    }}>
                    {i + 1 < step ? '✓' : i + 1}
                  </div>
                  <span className="text-xs whitespace-nowrap" style={{ color: i + 1 === step ? '#003865' : '#9CA3AF' }}>{s}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className="flex-1 h-0.5 mx-2 mb-4 rounded-full transition-all"
                    style={{ backgroundColor: i + 1 < step ? '#02C1D4' : '#E5E7EB' }} />
                )}
              </div>
            ))}
          </div>

          {/* Step content */}
          <div className="bg-white rounded-2xl p-7 border border-gray-200" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
            {step === 1 && (
              <div>
                <p className="font-bold text-base mb-4" style={{ color: '#003865' }}>Selecciona la cuenta origen</p>
                <div className="flex flex-col gap-3">
                  {accounts.map((a, i) => (
                    <button key={a.id} onClick={() => setFromIdx(i)}
                      className="flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all hover:border-blue-200"
                      style={{ borderColor: i === fromIdx ? '#02C1D4' : '#E5E7EB', backgroundColor: i === fromIdx ? '#F0FBFC' : 'white' }}>
                      <div className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-white text-sm shrink-0"
                        style={{ backgroundColor: '#003865' }}>{a.currency}</div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800">{a.alias}</p>
                        <p className="text-sm text-gray-400">{a.type} · {a.number}</p>
                      </div>
                      <p className="font-bold" style={{ color: '#003865' }}>{fmt(a.balance, a.currency === 'USD' ? '$' : 'Q')}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <p className="font-bold text-base mb-3" style={{ color: '#003865' }}>Banco destino</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {BANKS.map(b => (
                      <button key={b} onClick={() => setToBank(b)}
                        className="p-3 rounded-xl text-sm font-medium border-2 transition-all hover:border-blue-200 text-left"
                        style={{ borderColor: b === toBank ? '#02C1D4' : '#E5E7EB', backgroundColor: b === toBank ? '#F0FBFC' : 'white', color: '#003865' }}>
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="font-bold text-sm mb-2" style={{ color: '#003865' }}>Número de cuenta destino</p>
                  <input value={toAcct} onChange={e => setToAcct(e.target.value)}
                    placeholder="Ej. 1234567890"
                    className="w-full p-3 rounded-xl border-2 outline-none text-sm transition-colors focus:border-blue-400"
                    style={{ borderColor: '#E5E7EB' }} />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <p className="font-bold text-base mb-3" style={{ color: '#003865' }}>Monto a transferir</p>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-gray-400 text-lg">Q</span>
                    <input type="number" value={amount} onChange={e => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full pl-10 pr-4 py-4 rounded-xl border-2 outline-none text-2xl font-bold transition-colors focus:border-blue-400"
                      style={{ borderColor: '#E5E7EB', color: '#003865' }} />
                  </div>
                  <div className="flex gap-2 mt-3">
                    {['500','1000','2000','5000'].map(v => (
                      <button key={v} onClick={() => setAmount(v)}
                        className="px-4 py-2 rounded-xl text-sm font-medium border-2 transition-all"
                        style={{ borderColor: amount === v ? '#02C1D4' : '#E5E7EB', backgroundColor: amount === v ? '#F0FBFC' : 'white', color: '#003865' }}>
                        Q {v}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="font-bold text-sm mb-2" style={{ color: '#003865' }}>Concepto (opcional)</p>
                  <input value={concept} onChange={e => setConcept(e.target.value)}
                    placeholder="Ej. Pago de alquiler"
                    className="w-full p-3 rounded-xl border-2 outline-none text-sm transition-colors focus:border-blue-400"
                    style={{ borderColor: '#E5E7EB' }} />
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <p className="font-bold text-base mb-4" style={{ color: '#003865' }}>Confirma los datos</p>
                <div className="rounded-xl overflow-hidden border border-gray-100 mb-4">
                  <div className="bg-gray-50 px-4 py-3 text-xs font-semibold uppercase text-gray-400 tracking-wide">Resumen de transferencia</div>
                  <div className="divide-y divide-gray-50">
                    <Row label="Cuenta origen" value={accounts[fromIdx].alias} />
                    <Row label="Banco destino" value={toBank} />
                    <Row label="Cuenta destino" value={toAcct} />
                    <Row label="Monto" value={`Q ${amount}`} large />
                    {concept && <Row label="Concepto" value={concept} />}
                  </div>
                </div>
                <div className="flex gap-2 items-start p-3 rounded-xl" style={{ backgroundColor: '#FFFBEB' }}>
                  <span>⚠️</span>
                  <p className="text-xs text-yellow-700">Verifica los datos. Las transferencias confirmadas no pueden cancelarse.</p>
                </div>
              </div>
            )}
          </div>

          {/* Navigation buttons */}
          <div className="flex gap-3 mt-5">
            {step > 1 && (
              <button onClick={back} className="flex-1 h-12 rounded-xl border-2 text-sm font-semibold transition-colors hover:bg-gray-50"
                style={{ borderColor: '#E5E7EB', color: '#003865' }}>
                ← Atrás
              </button>
            )}
            {step < 4 ? (
              <button onClick={next}
                disabled={(step === 2 && (!toBank || !toAcct)) || (step === 3 && (!amount || parseFloat(amount) <= 0))}
                className="flex-1 h-12 rounded-xl text-white font-semibold text-sm disabled:opacity-40 transition-opacity"
                style={{ backgroundColor: '#003865' }}>
                Continuar →
              </button>
            ) : (
              <button onClick={confirm} className="flex-1 h-12 rounded-xl text-white font-semibold text-sm" style={{ backgroundColor: '#02C1D4' }}>
                Confirmar transferencia
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, large }: { label: string; value: string; large?: boolean }) {
  return (
    <div className="flex justify-between items-center px-4 py-3">
      <span className="text-sm text-gray-400">{label}</span>
      <span className={`font-semibold ${large ? 'text-lg' : 'text-sm'} text-gray-800`}>{value}</span>
    </div>
  );
}
