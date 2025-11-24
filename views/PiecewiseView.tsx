import React, { useState } from 'react';
import MathPlotter from '../components/MathPlotter';
import { Scissors } from 'lucide-react';

const PiecewiseView: React.FC = () => {
  const [breakPoint, setBreakPoint] = useState<number>(1);
  
  // f(x) = x + 1 when x < k
  // f(x) = 3     when x >= k
  // This is a classic simple example. Let's make it slightly more dynamic but hardcoded logic for simplicity.
  // Part 1: y = x + 1
  // Part 2: y = -x + 4
  
  const piecewiseFunc = (x: number) => {
    if (x < breakPoint) {
      return x + 1;
    } else {
      return -x + 5; // chosen so they might not meet immediately unless user adjusts
    }
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6 animate-fade-in">
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-xl">
          <h2 className="text-xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
            <Scissors /> Parçalı Fonksiyon
          </h2>
          <p className="text-slate-300 text-sm mb-6">
            Tanım kümesinin farklı aralıklarında farklı kurallarla tanımlanan fonksiyondur.
            <br/><br/>
            Sınır noktasına <strong>kritik nokta</strong> denir.
          </p>

          <div className="bg-slate-900 p-4 rounded-lg font-mono text-sm border border-slate-700 mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span>f(x) = </span>
              <div className="flex flex-col border-l-2 border-slate-500 pl-2 gap-2">
                <div className="text-emerald-400">
                  x + 1, <span className="text-slate-400 ml-2">x &lt; {breakPoint}</span>
                </div>
                <div className="text-orange-400">
                  -x + 5, <span className="text-slate-400 ml-2">x &ge; {breakPoint}</span>
                </div>
              </div>
            </div>
          </div>

          <div>
             <label className="block text-slate-300 font-bold mb-2">Kritik Nokta (x = {breakPoint})</label>
             <input 
               type="range" 
               min="-3" 
               max="5" 
               step="1"
               value={breakPoint} 
               onChange={(e) => setBreakPoint(parseInt(e.target.value))}
               className="w-full h-2 bg-slate-700 rounded-lg accent-yellow-400"
             />
          </div>
        </div>

        <div className="bg-yellow-900/20 p-4 rounded-xl border border-yellow-700/50">
           <h4 className="text-yellow-400 font-bold mb-2">Süreklilik Kontrolü</h4>
           <p className="text-sm text-slate-300">
             Sol Limit (x &rarr; {breakPoint}⁻): <span className="text-white font-bold">{(breakPoint + 1).toFixed(1)}</span>
             <br/>
             Sağ Limit (x &rarr; {breakPoint}⁺): <span className="text-white font-bold">{(-breakPoint + 5).toFixed(1)}</span>
           </p>
           {Math.abs((breakPoint + 1) - (-breakPoint + 5)) < 0.1 ? (
             <div className="mt-2 text-green-400 text-xs font-bold uppercase">Fonksiyon bu noktada Sürekli (Uçlar Birleşti)</div>
           ) : (
            <div className="mt-2 text-red-400 text-xs font-bold uppercase">Fonksiyon bu noktada Kopuk (Süreksiz)</div>
           )}
        </div>
      </div>

      <div className="lg:col-span-2">
        <MathPlotter 
          formula={piecewiseFunc}
          title="Parçalı Fonksiyon Grafiği"
          lineColor="#facc15"
        />
      </div>
    </div>
  );
};

export default PiecewiseView;
