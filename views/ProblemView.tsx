import React, { useState } from 'react';
import MathPlotter from '../components/MathPlotter';
import { Car, Flame } from 'lucide-react';

const ProblemView: React.FC = () => {
  const [scenario, setScenario] = useState<'taxi' | 'candle'>('taxi');

  // Taxi: Opening 20 TL, per km 15 TL. y = 15x + 20
  // Candle: Height 30cm, burns 2cm per hour. y = 30 - 2x
  
  const taxiFunc = (x: number) => {
    if (x < 0) return null; // Time/Distance can't be negative
    return 15 * x + 20;
  };

  const candleFunc = (x: number) => {
    if (x < 0) return null;
    const y = 30 - 2 * x;
    return y >= 0 ? y : null; // Candle stops at 0 height
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex gap-4 overflow-x-auto pb-2">
        <button 
          onClick={() => setScenario('taxi')}
          className={`flex-1 min-w-[150px] p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
            scenario === 'taxi' 
            ? 'border-yellow-500 bg-yellow-500/10 text-yellow-400' 
            : 'border-slate-700 bg-slate-800 text-slate-400 hover:bg-slate-750'
          }`}
        >
          <Car size={32} />
          <span className="font-bold">Taksi Ücreti</span>
        </button>

        <button 
          onClick={() => setScenario('candle')}
          className={`flex-1 min-w-[150px] p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
            scenario === 'candle' 
            ? 'border-orange-500 bg-orange-500/10 text-orange-400' 
            : 'border-slate-700 bg-slate-800 text-slate-400 hover:bg-slate-750'
          }`}
        >
          <Flame size={32} />
          <span className="font-bold">Mumun Erimesi</span>
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 bg-slate-800 p-6 rounded-2xl border border-slate-700">
           {scenario === 'taxi' && (
             <div className="space-y-4">
               <h3 className="text-xl font-bold text-yellow-400">Taksi Taksimetre Hesabı</h3>
               <p className="text-slate-300">
                 Bir şehirde taksi açılış ücreti <strong>20 TL</strong>'dir. 
                 Gidilen her kilometre için <strong>15 TL</strong> yazmaktadır.
               </p>
               
               <div className="bg-slate-900 p-4 rounded-lg text-sm space-y-2">
                 <div className="flex justify-between">
                   <span className="text-slate-400">Bağımsız Değişken (x):</span>
                   <span className="text-white">Mesafe (km)</span>
                 </div>
                 <div className="flex justify-between">
                   <span className="text-slate-400">Bağımlı Değişken (y):</span>
                   <span className="text-white">Ücret (TL)</span>
                 </div>
                 <div className="pt-2 border-t border-slate-700 mt-2 font-mono text-yellow-400 font-bold text-center text-lg">
                   y = 15x + 20
                 </div>
               </div>

               <div className="text-xs text-slate-400 italic">
                 Doğrusal artan bir fonksiyondur. Eğim (15) km başına maliyeti, Sabit (20) açılış ücretini temsil eder.
               </div>
             </div>
           )}

           {scenario === 'candle' && (
             <div className="space-y-4">
               <h3 className="text-xl font-bold text-orange-400">Mumun Erimesi</h3>
               <p className="text-slate-300">
                 Boyu <strong>30 cm</strong> olan bir mum yakıldığında saatte <strong>2 cm</strong> erimektedir.
               </p>
               
               <div className="bg-slate-900 p-4 rounded-lg text-sm space-y-2">
                 <div className="flex justify-between">
                   <span className="text-slate-400">Bağımsız Değişken (x):</span>
                   <span className="text-white">Zaman (saat)</span>
                 </div>
                 <div className="flex justify-between">
                   <span className="text-slate-400">Bağımlı Değişken (y):</span>
                   <span className="text-white">Boy (cm)</span>
                 </div>
                 <div className="pt-2 border-t border-slate-700 mt-2 font-mono text-orange-400 font-bold text-center text-lg">
                   y = 30 - 2x
                 </div>
               </div>

               <div className="text-xs text-slate-400 italic">
                 Doğrusal azalan bir fonksiyondur. Eğim (-2) erime hızını, Sabit (30) başlangıç boyunu temsil eder.
               </div>
             </div>
           )}
        </div>

        <div className="lg:col-span-2">
           <MathPlotter 
             formula={scenario === 'taxi' ? taxiFunc : candleFunc}
             domain={[0, scenario === 'taxi' ? 10 : 16]}
             range={[0, scenario === 'taxi' ? 200 : 35]}
             lineColor={scenario === 'taxi' ? '#eab308' : '#f97316'}
             title={scenario === 'taxi' ? "Ücret / Mesafe Grafiği" : "Boy / Zaman Grafiği"}
           />
        </div>
      </div>
    </div>
  );
};

export default ProblemView;
