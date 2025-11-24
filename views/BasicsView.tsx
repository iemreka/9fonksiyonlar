import React, { useState } from 'react';
import { ArrowRight, Box, RefreshCcw } from 'lucide-react';

const BasicsView: React.FC = () => {
  const [inputValue, setInputValue] = useState<number>(2);
  const [activeSetItem, setActiveSetItem] = useState<number | null>(null);

  // Machine Function: f(x) = 3x - 2
  const machineRule = (x: number) => 3 * x - 2;

  // Set Mapping Data
  const domainSet = [1, 2, 3, 4];
  const rangeSet = domainSet.map(x => x + 2); // f(x) = x + 2

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid md:grid-cols-2 gap-8">
        
        {/* Section 1: Function Machine */}
        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-xl">
          <h2 className="text-2xl font-bold text-indigo-400 mb-4 flex items-center gap-2">
            <Box /> 1. Fonksiyon Makinesi
          </h2>
          <p className="text-slate-300 mb-6">
            Fonksiyon, içine atılan sayıyı belirli bir kurala göre değiştiren bir makine gibidir.
            Her girdinin (x) <strong>tek bir</strong> çıktısı (y) olur.
          </p>

          <div className="bg-slate-900/50 p-6 rounded-xl flex flex-col items-center justify-center space-y-4">
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <label className="block text-xs text-slate-400 mb-1">Girdi (x)</label>
                <input 
                  type="number" 
                  value={inputValue} 
                  onChange={(e) => setInputValue(Number(e.target.value))}
                  className="w-20 h-12 bg-slate-700 text-center text-xl font-bold rounded-lg border-2 border-indigo-500 focus:outline-none focus:border-indigo-400"
                />
              </div>
              
              <div className="flex flex-col items-center">
                <ArrowRight className="text-slate-500 mb-1" />
                <div className="w-32 h-32 bg-indigo-600 rounded-2xl flex flex-col items-center justify-center shadow-lg transform transition-transform hover:scale-105">
                  <span className="text-white font-bold text-lg">f(x) = 3x - 2</span>
                  <RefreshCcw className="text-white/30 mt-2 w-6 h-6 animate-spin-slow" />
                </div>
                <ArrowRight className="text-slate-500 mt-1" />
              </div>

              <div className="text-center">
                <label className="block text-xs text-slate-400 mb-1">Çıktı (y)</label>
                <div className="w-20 h-12 bg-emerald-600/20 text-emerald-400 flex items-center justify-center text-xl font-bold rounded-lg border-2 border-emerald-500/50">
                  {machineRule(inputValue)}
                </div>
              </div>
            </div>
            
            <div className="text-sm text-slate-400 bg-slate-800 px-4 py-2 rounded-full">
              İşlem: 3 · ({inputValue}) - 2 = {machineRule(inputValue)}
            </div>
          </div>
        </div>

        {/* Section 2: Sets & Mapping */}
        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-xl">
          <h2 className="text-2xl font-bold text-cyan-400 mb-4 flex items-center gap-2">
            2. Tanım ve Değer Kümesi
          </h2>
          <p className="text-slate-300 mb-6">
            A kümesindeki her elemanın B kümesinde <strong>yalnız bir</strong> elemanla eşleşmesi gerekir.
            Açıkta eleman kalamaz.
          </p>

          <div className="flex justify-center items-center space-x-8 py-8 bg-slate-900/50 rounded-xl">
            {/* Domain A */}
            <div className="flex flex-col items-center">
              <span className="mb-2 font-bold text-slate-400">Tanım (A)</span>
              <div className="w-24 h-48 border-2 border-cyan-500/50 rounded-[3rem] flex flex-col items-center justify-center space-y-4 bg-slate-800/50">
                {domainSet.map((val) => (
                  <button
                    key={val}
                    onClick={() => setActiveSetItem(val)}
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold transition-all ${
                      activeSetItem === val 
                      ? 'bg-cyan-500 text-white scale-110 shadow-[0_0_15px_rgba(6,182,212,0.5)]' 
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            {/* Arrows */}
            <div className="h-48 flex flex-col justify-center space-y-4">
               {domainSet.map((val, idx) => (
                 <div key={idx} className="h-8 flex items-center">
                   <div className={`h-0.5 w-16 transition-all duration-300 ${activeSetItem === val ? 'bg-cyan-400 w-20' : 'bg-slate-700'}`}></div>
                   {activeSetItem === val && <div className="w-2 h-2 rounded-full bg-cyan-400"></div>}
                 </div>
               ))}
            </div>

            {/* Range B */}
            <div className="flex flex-col items-center">
              <span className="mb-2 font-bold text-slate-400">Değer (B)</span>
              <div className="w-24 h-48 border-2 border-rose-500/50 rounded-[3rem] flex flex-col items-center justify-center space-y-4 bg-slate-800/50">
                {rangeSet.map((val, idx) => (
                  <div
                    key={val}
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold transition-all ${
                      activeSetItem === domainSet[idx]
                      ? 'bg-rose-500 text-white scale-110 shadow-[0_0_15px_rgba(244,63,94,0.5)]' 
                      : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    {val}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="text-center mt-4 text-sm text-slate-400">
            Kural: f(x) = x + 2
          </div>
        </div>

      </div>
    </div>
  );
};

export default BasicsView;
