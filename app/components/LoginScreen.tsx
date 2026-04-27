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

  useEffect(() => { window.clarity?.('set', 'screen', 'Login'); }, []);

  const press = (d: string) => { if (pin.length < 4) setPin(p => p + d); };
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
      setError('PIN incorrecto. Intenta de nuevo.');
      setShake(true); setPin('');
      setTimeout(() => { setShake(false); setError(''); }, 900);
    }
  };

  const keys = ['1','2','3','4','5','6','7','8','9','','0','⌫'];

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#F0F2F5' }}>
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-96 p-10 text-white"
        style={{ background: 'linear-gradient(160deg,#003865 0%,#005a9e 100%)' }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm"
            style={{ backgroundColor: '#02C1D4' }}>BD</div>
          <span className="font-bold text-lg">Banco Demo</span>
        </div>
        <div>
          <p className="text-4xl font-bold leading-tight mb-4">Tu banco,<br/>donde estés.</p>
          <p className="text-blue-200 text-sm leading-relaxed">
            Administra tus cuentas, realiza transferencias y paga servicios de forma segura desde cualquier dispositivo.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          {['Transferencias en tiempo real','Pago de servicios en línea','Seguridad de última generación'].map(f => (
            <div key={f} className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: '#02C1D4' }}>
                <span className="text-white text-xs">✓</span>
              </div>
              <span className="text-sm text-blue-100">{f}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — login form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-sm"
              style={{ backgroundColor: '#003865' }}>BD</div>
            <span className="font-bold text-lg" style={{ color: '#003865' }}>Banco Demo</span>
          </div>

          <h1 className="text-2xl font-bold mb-1" style={{ color: '#003865' }}>Bienvenido</h1>
          <p className="text-gray-500 text-sm mb-8">Ingresa tu PIN de 4 dígitos para continuar</p>

          {/* PIN dots */}
          <div className={`flex justify-center gap-4 mb-6 ${shake ? 'animate-pulse' : ''}`}>
            {[0,1,2,3].map(i => (
              <div key={i} className="w-4 h-4 rounded-full border-2 transition-all"
                style={{ borderColor: '#003865', backgroundColor: pin.length > i ? '#003865' : 'transparent' }} />
            ))}
          </div>

          {error && (
            <div className="mb-4 px-4 py-2 rounded-xl text-sm text-center text-red-600" style={{ backgroundColor: '#FFF0F0' }}>
              {error}
            </div>
          )}
          {attempts >= 2 && !error && (
            <div className="mb-4 px-4 py-2 rounded-xl text-sm text-center" style={{ backgroundColor: '#FFFBEB', color: '#92400E' }}>
              💡 PIN de demo: <strong>1234</strong>
            </div>
          )}

          {/* Keypad */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            {keys.map((k, i) => (
              k === '' ? <div key={i} /> :
              k === '⌫' ? (
                <button key={i} onClick={del}
                  className="h-14 rounded-2xl flex items-center justify-center text-xl font-light border transition-colors hover:bg-gray-50 active:bg-gray-100"
                  style={{ borderColor: '#E5E7EB', color: '#6B7280' }}>⌫</button>
              ) : (
                <button key={i} onClick={() => press(k)}
                  className="h-14 rounded-2xl flex items-center justify-center text-xl font-medium border transition-colors hover:bg-gray-50 active:bg-gray-100"
                  style={{ borderColor: '#E5E7EB', color: '#111827' }}>{k}</button>
              )
            ))}
          </div>

          {pin.length === 4 && (
            <button onClick={submit}
              className="w-full h-12 rounded-2xl text-white font-semibold transition-opacity hover:opacity-90 mb-3"
              style={{ backgroundColor: '#003865' }}>
              Ingresar
            </button>
          )}

          <button onClick={() => { window.clarity?.('set', 'login_method', 'biometric'); window.clarity?.('identify', 'demo-user-001'); onLogin(); }}
            className="w-full h-12 rounded-2xl font-semibold text-sm border transition-colors hover:bg-gray-50 flex items-center justify-center gap-2"
            style={{ borderColor: '#E5E7EB', color: '#003865' }}>
            <span>👆</span> Acceso con huella dactilar
          </button>
        </div>
      </div>
    </div>
  );
}
