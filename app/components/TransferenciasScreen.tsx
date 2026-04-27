'use client';
import { useEffect, useState } from 'react';
import { accounts, fmt } from '../data/banking';
import type { Screen } from '../page';

declare global { interface Window { clarity?: (...a: unknown[]) => void } }

interface Props { navigate: (s: Screen) => void }

const BANKS = ['Banco Demo','Banrural','BAC Credomatic','G&T Continental','Banco Agromercantil','Industrial'];

export default function TransferenciasScreen({ navigate }: Props) {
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

  const next = () => {
    const ns = step + 1;
    setStep(ns);
    window.clarity?.('set', 'transfer_step', String(ns));
  };
  const back = () => step > 1 ? setStep(s => s - 1) : navigate('home');

  const confirm = () => {
    window.clarity?.('set', 'transfer_completed', 'true');
    setDone(true);
  };

  if (done) return (
    <div className="flex flex-col flex-1 items-center justify-center px-6 gap-6" style={{ backgroundColor: '#F5F7FA' }}>
      <div className="w-20 h-20 rounded-full flex items-center justify-center text-4xl" style={{ backgroundColor: '#E6FCF9' }}>✅</div>
      <div className="text-center">
        <p className="font-bold text-xl" style={{ color: '#003865' }}>¡Transferencia exitosa!</p>
        <p className="text-gray-500 text-sm mt-1">Q {amount} enviados</p>
      </div>
      <div className="w-full bg-white rounded-2xl p-4 shadow-sm text-sm space-y-2">
        <Row label="De" value={accounts[fromIdx].alias} />
        <Row label="Banco destino" value={toBank} />
        <Row label="Cuenta destino" value={toAcct} />
        <Row label="Monto" value={`Q ${amount}`} />
        {concept && <Row label="Concepto" value={concept} />}
        <Row label="Ref." value={`TRF${Date.now().toString().slice(-8)}`} />
      </div>
      <button onClick={() => { setDone(false); setStep(1); setAmount(''); setToAcct(''); setToBank(''); setConcept(''); }}
        className="w-full h-12 rounded-2xl text-white font-semibold" style={{ backgroundColor: '#003865' }}>
        Nueva transferencia
      </button>
      <button onClick={() => navigate('home')} className="text-sm" style={{ color: '#02C1D4' }}>
        Ir al inicio
      </button>
    </div>
  );

  return (
    <div className="flex flex-col min-h-full" style={{ backgroundColor: '#F5F7FA' }}>
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-5 pb-4" style={{ backgroundColor: '#003865' }}>
        <button onClick={back} className="text-white text-lg">←</button>
        <p className="text-white font-semibold text-base flex-1">Transferir dinero</p>
      </div>

      {/* Progress */}
      <div className="flex gap-1 px-4 pt-4">
        {[1,2,3,4].map(s => (
          <div key={s} className="flex-1 h-1 rounded-full transition-all"
            style={{ backgroundColor: s <= step ? '#02C1D4' : '#ddd' }} />
        ))}
      </div>
      <p className="text-xs text-gray-400 px-4 mt-1">Paso {step} de 4</p>

      <div className="flex flex-col gap-4 px-4 mt-4">
        {step === 1 && (
          <>
            <Label>Cuenta origen</Label>
            <div className="flex flex-col gap-2">
              {accounts.map((a, i) => (
                <button key={a.id} onClick={() => setFromIdx(i)}
                  className="flex items-center gap-3 p-4 rounded-2xl transition-all"
                  style={{ backgroundColor: 'white', border: `2px solid ${i === fromIdx ? '#02C1D4' : 'transparent'}` }}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                    style={{ backgroundColor: '#003865' }}>
                    {a.currency}
                  </div>
                  <div className="text-left flex-1">
                    <p className="font-medium text-sm text-gray-800">{a.alias}</p>
                    <p className="text-xs text-gray-400">{a.number}</p>
                  </div>
                  <p className="text-sm font-semibold" style={{ color: '#003865' }}>
                    {fmt(a.balance, a.currency === 'USD' ? '$' : 'Q')}
                  </p>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <Label>Banco destino</Label>
            <div className="grid grid-cols-2 gap-2">
              {BANKS.map(b => (
                <button key={b} onClick={() => setToBank(b)}
                  className="p-3 rounded-2xl text-sm font-medium text-left transition-all"
                  style={{ backgroundColor: 'white', border: `2px solid ${b === toBank ? '#02C1D4' : 'transparent'}`, color: '#003865' }}>
                  {b}
                </button>
              ))}
            </div>
            <Label>No. de cuenta destino</Label>
            <input value={toAcct} onChange={e => setToAcct(e.target.value)}
              placeholder="Ej. 1234567890"
              className="w-full p-4 rounded-2xl bg-white outline-none text-sm" style={{ border: '2px solid #eee' }} />
          </>
        )}

        {step === 3 && (
          <>
            <Label>Monto a transferir</Label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-gray-400">Q</span>
              <input type="number" value={amount} onChange={e => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full pl-8 pr-4 py-4 rounded-2xl bg-white outline-none text-xl font-bold"
                style={{ border: '2px solid #eee', color: '#003865' }} />
            </div>
            <Label>Concepto (opcional)</Label>
            <input value={concept} onChange={e => setConcept(e.target.value)}
              placeholder="Ej. Pago de alquiler"
              className="w-full p-4 rounded-2xl bg-white outline-none text-sm" style={{ border: '2px solid #eee' }} />
            <div className="flex gap-2 flex-wrap">
              {['500','1000','2000','5000'].map(v => (
                <button key={v} onClick={() => setAmount(v)}
                  className="px-4 py-2 rounded-full text-sm font-medium"
                  style={{ backgroundColor: amount === v ? '#02C1D4' : 'white', color: amount === v ? 'white' : '#003865', border: '1px solid #ddd' }}>
                  Q {v}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <Label>Confirmar transferencia</Label>
            <div className="bg-white rounded-2xl p-4 shadow-sm text-sm space-y-3">
              <Row label="De" value={accounts[fromIdx].alias} />
              <Row label="Banco" value={toBank} />
              <Row label="Cuenta" value={toAcct} />
              <Row label="Monto" value={`Q ${amount}`} />
              {concept && <Row label="Concepto" value={concept} />}
            </div>
            <div className="bg-yellow-50 rounded-xl p-3 flex gap-2">
              <span>⚠️</span>
              <p className="text-xs text-yellow-700">Verifica los datos antes de confirmar. Las transferencias no son reversibles.</p>
            </div>
          </>
        )}
      </div>

      <div className="px-4 mt-auto pb-4 pt-4">
        {step < 4 ? (
          <button onClick={next}
            disabled={
              (step === 1) ? false :
              (step === 2) ? !toBank || !toAcct :
              (step === 3) ? !amount || parseFloat(amount) <= 0 : false
            }
            className="w-full h-12 rounded-2xl text-white font-semibold disabled:opacity-40 transition-opacity"
            style={{ backgroundColor: '#003865' }}>
            Continuar
          </button>
        ) : (
          <button onClick={confirm}
            className="w-full h-12 rounded-2xl text-white font-semibold"
            style={{ backgroundColor: '#02C1D4' }}>
            Confirmar transferencia
          </button>
        )}
      </div>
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
