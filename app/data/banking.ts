export const accounts = [
  { id: 'acc1', type: 'Cuenta de Ahorro',   number: '****4821', balance: 12450.75, currency: 'GTQ', alias: 'Cuenta Principal' },
  { id: 'acc2', type: 'Cuenta Corriente',   number: '****9034', balance: 5280.00,  currency: 'GTQ', alias: 'Cuenta Nómina' },
  { id: 'acc3', type: 'Cuenta Dólares',     number: '****2217', balance: 1840.50,  currency: 'USD', alias: 'Cuenta USD' },
];

export const transactions = [
  { id:'t1', description:'Transferencia recibida', amount:2500,   type:'credit', icon:'⬇️', date:'26 Abr', time:'10:32', ref:'TRF202604261', status:'completado', accountId:'acc1' },
  { id:'t2', description:'Pago EEGSA',             amount:245.80, type:'debit',  icon:'⚡', date:'25 Abr', time:'09:15', ref:'PAG202604251', status:'completado', accountId:'acc1' },
  { id:'t3', description:'Supermercado La Torre',  amount:389.50, type:'debit',  icon:'🛒', date:'24 Abr', time:'16:45', ref:'COM202604241', status:'completado', accountId:'acc1' },
  { id:'t4', description:'Nómina',                 amount:8500,   type:'credit', icon:'💼', date:'23 Abr', time:'07:00', ref:'NOM202604231', status:'completado', accountId:'acc1' },
  { id:'t5', description:'Claro Guatemala',        amount:149,    type:'debit',  icon:'📱', date:'22 Abr', time:'11:20', ref:'PAG202604221', status:'completado', accountId:'acc1' },
  { id:'t6', description:'Transferencia enviada',  amount:1200,   type:'debit',  icon:'⬆️', date:'21 Abr', time:'14:10', ref:'TRF202604211', status:'completado', accountId:'acc1' },
  { id:'t7', description:'Netflix',                amount:95,     type:'debit',  icon:'🎬', date:'20 Abr', time:'00:01', ref:'COM202604201', status:'completado', accountId:'acc2' },
  { id:'t8', description:'EMPAGUA',                amount:88,     type:'debit',  icon:'💧', date:'19 Abr', time:'10:05', ref:'PAG202604191', status:'completado', accountId:'acc2' },
];

export const services = [
  { id:'s1', name:'EEGSA',     icon:'⚡', sub:'Electricidad' },
  { id:'s2', name:'EMPAGUA',   icon:'💧', sub:'Agua' },
  { id:'s3', name:'Claro',     icon:'📱', sub:'Teléfono' },
  { id:'s4', name:'Tigo',      icon:'📲', sub:'Teléfono' },
  { id:'s5', name:'Telecable', icon:'📡', sub:'Internet' },
  { id:'s6', name:'SAT',       icon:'🏛️', sub:'Impuestos' },
  { id:'s7', name:'IGSS',      icon:'🏥', sub:'Seguro Social' },
  { id:'s8', name:'Netflix',   icon:'🎬', sub:'Streaming' },
];

export const cards = [
  { id:'c1', type:'VISA Clásica',    number:'**** **** **** 8821', holder:'EDGAR R GARCIA', expiry:'09/28', limit:15000, used:4320.50,  bg:'from-[#003865] to-[#005a9e]' },
  { id:'c2', type:'Mastercard Oro',  number:'**** **** **** 3309', holder:'EDGAR R GARCIA', expiry:'03/27', limit:30000, used:8750,     bg:'from-[#1a1a2e] to-[#16213e]' },
  { id:'c3', type:'VISA Débito',     number:'**** **** **** 4821', holder:'EDGAR R GARCIA', expiry:'12/26', limit:0,     used:0,        bg:'from-[#02C1D4] to-[#0191a0]' },
];

export const fmt = (n: number, cur = 'Q') =>
  `${cur} ${n.toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
