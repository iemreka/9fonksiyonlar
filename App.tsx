import React, { useState } from 'react';
import { 
  Calculator, 
  LayoutTemplate, 
  TrendingUp, 
  Scissors, 
  BrainCircuit,
  Menu,
  X
} from 'lucide-react';
import { ViewId, NavItem } from './types';

// View Imports
import BasicsView from './views/BasicsView';
import LinearLabView from './views/LinearLabView';
import TransformationView from './views/TransformationView';
import PiecewiseView from './views/PiecewiseView';
import ProblemView from './views/ProblemView';

const NAV_ITEMS: NavItem[] = [
  { 
    id: ViewId.BASICS, 
    label: 'Temel Mantık', 
    icon: <BrainCircuit size={20} />,
    description: 'Fonksiyon makinesi, tanım ve değer kümesi'
  },
  { 
    id: ViewId.LINEAR_LAB, 
    label: 'Doğrusal Dünya', 
    icon: <TrendingUp size={20} />,
    description: 'ax+b, orijin, sabit ve birim fonksiyonlar'
  },
  { 
    id: ViewId.TRANSFORMATIONS, 
    label: 'Dönüşümler', 
    icon: <LayoutTemplate size={20} />,
    description: 'Öteleme ve Mutlak Değer'
  },
  { 
    id: ViewId.PIECEWISE, 
    label: 'Parçalı Fonksiyon', 
    icon: <Scissors size={20} />,
    description: 'Kritik noktalar ve süreklilik'
  },
  { 
    id: ViewId.PROBLEMS, 
    label: 'Problemler', 
    icon: <Calculator size={20} />,
    description: 'Günlük hayat problemleri ve modelleme'
  }
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewId>(ViewId.BASICS);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch (currentView) {
      case ViewId.BASICS: return <BasicsView />;
      case ViewId.LINEAR_LAB: return <LinearLabView />;
      case ViewId.TRANSFORMATIONS: return <TransformationView />;
      case ViewId.PIECEWISE: return <PiecewiseView />;
      case ViewId.PROBLEMS: return <ProblemView />;
      default: return <BasicsView />;
    }
  };

  const activeNav = NAV_ITEMS.find(n => n.id === currentView);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col md:flex-row font-sans overflow-hidden">
      
      {/* Mobile Header */}
      <div className="md:hidden bg-slate-800 p-4 flex items-center justify-between border-b border-slate-700">
        <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
          FonksiyonMatik
        </h1>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-300">
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-slate-800 border-r border-slate-700 transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 border-b border-slate-700 hidden md:block">
           <h1 className="text-2xl font-black bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent tracking-tight">
            FonksiyonMatik
           </h1>
           <p className="text-xs text-slate-500 mt-1">9. Sınıf Matematik</p>
        </div>

        <nav className="p-4 space-y-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group text-left
                ${currentView === item.id 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
                  : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-100'
                }
              `}
            >
              <div className={`${currentView === item.id ? 'text-white' : 'text-slate-500 group-hover:text-indigo-400'}`}>
                {item.icon}
              </div>
              <div>
                <div className="font-semibold text-sm">{item.label}</div>
              </div>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto h-[calc(100vh-64px)] md:h-screen p-4 md:p-8 bg-slate-900 relative">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <header className="mb-8 animate-fade-in-up">
            <h2 className="text-3xl font-bold text-white mb-2">{activeNav?.label}</h2>
            <p className="text-slate-400">{activeNav?.description}</p>
          </header>

          {/* Content View */}
          <div className="min-h-[500px]">
            {renderContent()}
          </div>
          
        </div>
      </main>

      {/* Overlay for mobile sidebar */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default App;
