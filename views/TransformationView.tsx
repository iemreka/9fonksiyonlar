import React, { useState } from 'react';
import MathPlotter from '../components/MathPlotter';
import { ArrowLeftRight, ArrowUpDown, Move } from 'lucide-react';

const TransformationView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'shift' | 'absolute'>('shift');
  
  // Shift State
  const [verticalShift, setVerticalShift] = useState(0);
  const [horizontalShift, setHorizontalShift] = useState(0);
  
  // Absolute State
  const [absH, setAbsH] = useState(0); // horizontal shift for abs
  const [absK, setAbsK] = useState(0); // vertical shift for abs

  // Functions
  // Base function for shifting is usually x or x^2, but syllabus says linear context mostly.
  // Let's use f(x) = x for simplicity to show shifts clearly, or f(x) = 2x.
  const baseSlope = 1;
  
  // Shifting Logic: y = f(x - h) + k
  // Using base f(x) = x => y = (x - h) + k. This simplifies to y = x - h + k. 
  // Visually indistinguishable for linear lines unless we use a point or f(x)=|x|. 
  // Since linear functions extend infinitely, horizontal shift looks like vertical shift.
  // HOWEVER, the curriculum emphasizes "reflection" or "change in b". 
  // BETTER APPROACH: Use f(x) = |x| for Section 9 (Absolute) and explicitly show it here too to demonstrate shift better?
  // The prompt separates "Section 6: Translation" and "Section 9: Absolute".
  // For Section 6 with pure linear lines: f(x) = ax. Shift Up: ax + k. Shift Right: a(x-r).
  
  const linearShiftFormula = (x: number) => baseSlope * (x - horizontalShift) + verticalShift;
  const absoluteFormula = (x: number) => Math.abs(x - absH) + absK;

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Tabs */}
      <div className="flex space-x-2 bg-slate-800 p-1 rounded-lg w-fit">
        <button
          onClick={() => setActiveTab('shift')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'shift' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
          }`}
        >
          Öteleme (Doğrusal)
        </button>
        <button
          onClick={() => setActiveTab('absolute')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'absolute' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
          }`}
        >
          Mutlak Değer
        </button>
      </div>

      {activeTab === 'shift' && (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-1 space-y-6">
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-xl">
               <h3 className="text-xl font-bold text-indigo-400 mb-4 flex items-center gap-2">
                 <ArrowUpDown /> Öteleme Kontrolü
               </h3>
               
               <div className="space-y-6">
                 <div>
                   <label className="block text-slate-300 text-sm mb-2">Dikey Öteleme (k): {verticalShift}</label>
                   <input 
                    type="range" min="-5" max="5" step="1" 
                    value={verticalShift}
                    onChange={(e) => setVerticalShift(Number(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg accent-indigo-500"
                   />
                   <p className="text-xs text-slate-500 mt-1">f(x) + k : Grafik yukarı/aşağı kayar</p>
                 </div>

                 <div>
                   <label className="block text-slate-300 text-sm mb-2">Yatay Öteleme (r): {horizontalShift}</label>
                   <input 
                    type="range" min="-5" max="5" step="1" 
                    value={horizontalShift}
                    onChange={(e) => setHorizontalShift(Number(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg accent-cyan-500"
                   />
                   <p className="text-xs text-slate-500 mt-1">f(x - r) : Grafik sağa/sola kayar</p>
                 </div>
               </div>

               <div className="mt-6 p-4 bg-slate-900 rounded-lg border border-slate-700 font-mono text-sm">
                 <div className="text-slate-400">Temel: f(x) = x</div>
                 <div className="text-white mt-1">
                   Yeni: g(x) = (x <span className="text-cyan-400">{horizontalShift < 0 ? `+ ${Math.abs(horizontalShift)}` : `- ${horizontalShift}`}</span>) <span className="text-indigo-400">{verticalShift >= 0 ? `+ ${verticalShift}` : verticalShift}</span>
                 </div>
                 <div className="text-white font-bold mt-2 border-t border-slate-700 pt-2">
                   g(x) = x {verticalShift - horizontalShift >= 0 ? `+ ${verticalShift - horizontalShift}` : `- ${Math.abs(verticalShift - horizontalShift)}`}
                 </div>
               </div>
            </div>
            <p className="text-sm text-slate-400 italic bg-slate-800/50 p-3 rounded">
              Not: Doğrusal fonksiyonlarda yatay ve dikey öteleme sonuçta aynı doğru denklemini üretebilir, ancak mantık farklıdır.
            </p>
          </div>
          <div className="md:col-span-2">
            <MathPlotter 
              formula={linearShiftFormula}
              title="Öteleme Grafiği"
              referenceFormula={(x) => x} // Origin line
              referenceColor="#64748b"
              lineColor="#818cf8"
            />
          </div>
        </div>
      )}

      {activeTab === 'absolute' && (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-1 space-y-6">
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-xl">
               <h3 className="text-xl font-bold text-rose-400 mb-4 flex items-center gap-2">
                 <Move /> Mutlak Değer Fonksiyonu
               </h3>
               
               <p className="text-slate-300 text-sm mb-6">
                 f(x) = |x| fonksiyonu V şeklindedir. İçeriyi 0 yapan değer kırılma noktasıdır (Kritik Nokta).
               </p>

               <div className="space-y-6">
                 <div>
                   <label className="block text-slate-300 text-sm mb-2">Yatay Konum (h): {absH}</label>
                   <input 
                    type="range" min="-5" max="5" step="0.5" 
                    value={absH}
                    onChange={(e) => setAbsH(Number(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg accent-rose-500"
                   />
                 </div>

                 <div>
                   <label className="block text-slate-300 text-sm mb-2">Dikey Konum (k): {absK}</label>
                   <input 
                    type="range" min="-5" max="5" step="0.5" 
                    value={absK}
                    onChange={(e) => setAbsK(Number(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg accent-orange-500"
                   />
                 </div>
               </div>

               <div className="mt-6 p-4 bg-slate-900 rounded-lg border border-slate-700 font-mono text-lg text-center">
                 y = |x <span className="text-rose-400">{absH < 0 ? `+ ${Math.abs(absH)}` : `- ${absH}`}</span>| <span className="text-orange-400">{absK >= 0 ? `+ ${absK}` : absK}</span>
               </div>
            </div>
          </div>
          <div className="md:col-span-2">
            <MathPlotter 
              formula={absoluteFormula}
              title="Mutlak Değer Grafiği"
              lineColor="#f43f5e"
            />
             <div className="mt-4 flex gap-4">
               <div className="flex-1 bg-slate-800 p-4 rounded-xl border-l-4 border-rose-500">
                 <h4 className="text-white font-bold text-sm">Tepe Noktası (Kritik Nokta)</h4>
                 <p className="text-slate-400 text-sm">({absH}, {absK})</p>
               </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default TransformationView;
