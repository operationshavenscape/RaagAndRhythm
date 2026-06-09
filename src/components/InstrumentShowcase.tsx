import React from 'react';

const instruments = [
  { name: 'Tabla', img: '/instruments/tabla.svg', note: 'Rhythm & taal practice' },
  { name: 'Guitar', img: '/instruments/guitar.svg', note: 'Chords, lead & strumming' },
  { name: 'Sitar', img: '/instruments/sitar.svg', note: 'Classical melody training' },
  { name: 'Flute', img: '/instruments/flute.svg', note: 'Breath control & raag' },
  { name: 'Harmonium', img: '/instruments/harmonium.svg', note: 'Vocal support & swar' },
];

export const InstrumentShowcase: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <section className="dashboard-instruments">
    <div className="flex items-center justify-between gap-4 mb-5">
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.35em] text-[#D4A373]">Academy instruments</p>
        <h3 className="text-2xl font-black tracking-tighter text-[#3D3A35]">Tabla, guitar & more</h3>
      </div>
      <div className="hidden md:block text-4xl">🎶</div>
    </div>
    <div className={`grid gap-4 ${compact ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-3 xl:grid-cols-5'}`}>
      {instruments.map((item) => (
        <div key={item.name} className="instrument-card group">
          <img src={item.img} alt={item.name} className="h-24 w-full object-contain drop-shadow-xl transition-transform duration-300 group-hover:scale-110" />
          <p className="mt-3 text-sm font-black text-[#3D3A35]">{item.name}</p>
          <p className="text-[10px] font-bold text-[#7C756D]">{item.note}</p>
        </div>
      ))}
    </div>
  </section>
);
