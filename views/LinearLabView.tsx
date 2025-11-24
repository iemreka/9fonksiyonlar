import React, { useState } from 'react';
import MathPlotter from '../components/MathPlotter';
import { Sliders, CheckCircle } from 'lucide-react';

const LinearLabView: React.FC = () => {
  const [a, setA] = useState<number>(1);
  const [b, setB] = useState<number>(0);
  const [showIdentity, setShowIdentity] = useState<boolean>(false);

  // The main function
  const currentFunction = (x: number) => a * x + b;
  // Identity function for reference
  const identityFunction = (x: number) => x;

  // Determine function type for educational feedback
  const getFunctionType = () => {
    if (a === 0) return "Sabit Fonksiyon (f(x) = c)";
    if (a === 1 && b === 0) return "Birim (Özdeşlik) Fonksiyon (f(x) = x)";
    if (b === 0) return "Orijinden Geçen Doğrusal Fonksiyon (f(x) = ax)";
    return "Doğrusal Fonksiyon (f(x) = ax + b)";
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6 animate-fade-in">
      
      {/* Controls Column */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-xl">
          <h2 className="text-xl font-bold text-indigo-400 mb-6 flex items-center gap-2">
            <Sliders size={20}/> Parametreler
          </h2>

          <div className="space-y-8">
            {/* Slope Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-slate-300 font-medium">Eğim (a)</label>
                <span className="bg-indigo-500/20 text-indigo-300 px-2 py-1 rounded text-sm font-bold">{a.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="-5"
                max="5"
                step="0.5"
                value={a}
                onChange={(e) => setA(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <p className="text-xs text-slate-500 mt-2">
                'a' değeri doğrunun dikliğini ve yönünü belirler.
              </p>
            </div>

            {/* Intercept Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-slate-300 font-medium">Sabit Terim (b)</label>
                <span className="bg-pink-500/20 text-pink-300 px-2 py-1 rounded text-sm font-bold">{b.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="-5"
                max="5"
                step="1"
                value={b}
                onChange={(e) => setB(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-pink-500"
              />
              <p className="text-xs text-slate-500 mt-2">
                'b' değeri doğrunun y eksenini kestiği noktadır.
              </p>
            </div>

            {/* Toggles */}
            <div className="flex items-center gap-3 pt-4 border-t border-slate-700">
               <input 
                type="checkbox" 
                id="showId" 
                checked={showIdentity} 
                onChange={() => setShowIdentity(!showIdentity)}
                className="w-5 h-5 accent-emerald-500 rounded cursor-pointer"
               />
               <label htmlFor="showId" className="text-slate-300 cursor-pointer select-none">
                 Referans Doğrusu (y=x) Göster
               </label>
            </div>
          </div>
        </div>

        {/* Info Card */}
        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-xl">
           <h3 className="text-lg font-bold text-slate-200 mb-2">Analiz</h3>
           <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
             <div className="text-2xl font-mono text-center mb-2">
               <span className="text-indigo-400">f(x)</span> = 
               <span className="text-indigo-400"> {a !== 0 ? `${a}x` : ''} </span>
               <span className="text-pink-400"> {b >= 0 && a !==0 ? `+ ${b}` : b < 0 ? `- ${Math.abs(b)}` : a===0 ? `${b}` : ''}</span>
             </div>
             <div className="text-center">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-900/30 px-3 py-1 rounded-full">
                   <CheckCircle size={12}/> {getFunctionType()}
                </span>
             </div>
           </div>
        </div>
      </div>

      {/* Graph Column */}
      <div className="lg:col-span-2">
        <MathPlotter 
          formula={currentFunction}
          title="Doğrusal Fonksiyon Laboratuvarı"
          referenceFormula={showIdentity ? identityFunction : undefined}
          referenceColor="#10b981" // emerald
          lineColor="#6366f1" // indigo
        />
        
        <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
               <h4 className="font-bold text-indigo-300 mb-1">Orijinden Geçenler (y = ax)</h4>
               <p className="text-sm text-slate-400">
                 Sabit terim <b>b = 0</b> olduğunda, doğru her zaman (0,0) noktasından geçer.
                 <br/>
                 <button onClick={() => {setA(2); setB(0);}} className="text-indigo-400 underline text-xs mt-1">Örnek: f(x) = 2x</button>
               </p>
            </div>
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
               <h4 className="font-bold text-pink-300 mb-1">Sabit Fonksiyon (y = c)</h4>
               <p className="text-sm text-slate-400">
                 Eğim <b>a = 0</b> olduğunda, x değişse bile y değişmez. Doğru x eksenine paralel olur.
                 <br/>
                 <button onClick={() => {setA(0); setB(3);}} className="text-pink-400 underline text-xs mt-1">Örnek: f(x) = 3</button>
               </p>
            </div>
        </div>
      </div>

    </div>
  );
};

export default LinearLabView;
