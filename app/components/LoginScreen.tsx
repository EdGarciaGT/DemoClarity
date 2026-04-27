'use client';
import { useState, useEffect } from 'react';

declare global { interface Window { clarity?: (...a: unknown[]) => void } }

interface Props { onLogin: () => void }

const PIN_CORRECT = '1234';

export default function LoginScreen({ onLogin }: Props) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    window.clarity?.('set', 'screen', 'Login');
  }, []);

  const press = (d: string) => {
    if (pin.length < 4) setPin(p => p + d);
  };

  const del = () => setPin(p => p.slice(0, -1));

  const submit = () => {
    if (pin === PIN_CORRECT) {
      window.clarity?.('set', 'login_method', 'pin');
      window.clarity?.('identify', 'demo-user-001');
      onLogin();
    } else {
      const next = attempts + 1;
      setAttempts(next);
      window.clarity?.('set', 'login_failed', String(next));
      setError('PIN incorrecto');
      setShake(true);
      setPin('');
      setTimeout(() => { setShake(false); setError(''); }, 800);
    }
  };

  const biometric = () => {
    window.clarity?.('set', 'login_method', 'biometric');
    window.clarity?.('identify', 'demo-user-001');
    onLogin();
  };

  const keys = ['1','2','3','4','5','6','7','8','9','','0','⌫'];

  return (
    <div className="flex flex-col flex-1 items-center justify-between py-10 px-6" style={{ background: 'linear-gradient(160deg,#003865 0%,#005a9e 100%)' }}>
      {/* Logo */}
      <div className="flex flex-col items-center gap-2 mt-4">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ backgroundColor: '#02C1D4' }}>
          <span className="text-white font-bold text-2xl">BD</span>
        </div>
        <span className="text-white font-bold text-xl tracking-wide">Banco Demo</span>
        <span className="text-blue-200 text-sm">Banca en línea</span>
      </div>

      {/* PIN display */}
      <div className="flex flex-col items-center gap-6 w-full">
        <p className="text-white text-base">Ingresa tu PIN</p>
        <div className={`flex gap-4 transition-all ${shake ? 'animate-pulse' : ''}`}>
          {[0,1,2,3].map(i => (
            <div key={i} className="w-4 h-4 rounded-full border-2 border-white transition-all"
              style={{ backgroundColor: pin.length > i ? 'white' : 'transparent' }} />
          ))}
        </div>
        {error && <p className="text-red-300 text-sm">{error}</p>}
        {attempts >= 2 && !error && (
          <p className="text-yellow-300 text-sm">💡 PIN de demo: 1234</p>
        )}

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-3 w-full max-w-[260px]">
          {keys.map((k, i) => (
            k === '' ? <div key={i} /> :
            k === '⌫' ? (
              <button key={i} onClick={del}
                className="h-14 rounded-2xl flex items-center justify-center text-white text-xl font-light active:opacity-60"
                style={{ backgroundColor: 'rgba(255,255,255,0.12)' }}>
                ⌫
              </button>
            ) : (
              <button key={i} onClick={() => press(k)}
                className="h-14 rounded-2xl flex items-center justify-center text-white text-xl font-medium active:opacity-60 transition-opacity"
                style={{ backgroundColor: 'rgba(255,255,255,0.12)' }}>
                {k}
              </button>
            )
          ))}
        </div>

        {/* Enter */}
        {pin.length === 4 && (
          <button onClick={submit}
            className="w-full max-w-[260px] h-12 rounded-2xl text-white font-semibold text-base transition-opacity active:opacity-70"
            style={{ backgroundColor: '#02C1D4' }}>
            Ingresar
          </button>
        )}
      </div>

      {/* Biometric */}
      <div className="flex flex-col items-center gap-3">
        <button onClick={biometric} className="flex flex-col items-center gap-1 opacity-80 hover:opacity-100 transition-opacity">
          <span className="text-3xl">👆</span>
          <span className="text-blue-200 text-xs">Usar huella dactilar</span>
        </button>
        <p className="text-blue-300 text-xs">v1.0 · Demo</p>
      </div>
    </div>
  );
}
