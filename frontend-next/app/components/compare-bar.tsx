"use client";

import { useCompare } from '../context/compare-context';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function CompareBar() {
  const { selectedCars, toggleCarSelection, clearSelection } = useCompare();
  const pathname = usePathname();

  if (selectedCars.length === 0 || pathname === '/comparar') return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-2xl">
      <div className="bg-gray-900 text-white rounded-2xl shadow-2xl p-4 flex items-center justify-between border border-gray-700 backdrop-blur-md bg-opacity-95">
        <div className="flex items-center gap-4">
          <div className="bg-red-600 text-white text-xs font-black w-6 h-6 flex items-center justify-center rounded-full animate-bounce">
            {selectedCars.length}
          </div>
          <p className="text-sm font-bold hidden sm:block">Veículos para comparar</p>
          
          <div className="flex gap-2">
            {selectedCars.map(car => (
              <div key={car.id} className="relative group">
                <div className="w-10 h-10 rounded-lg overflow-hidden border border-gray-600">
                  <img src={car.imagem_url} alt={car.modelo} className="w-full h-full object-cover" />
                </div>
                <button 
                  onClick={() => toggleCarSelection(car)}
                  className="absolute -top-2 -right-2 bg-gray-800 text-white rounded-full w-4 h-4 text-[10px] flex items-center justify-center border border-gray-600 hover:bg-red-600 transition-colors"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={clearSelection}
            className="text-xs text-gray-400 hover:text-white transition-colors font-medium underline underline-offset-4"
          >
            Limpar
          </button>
          <Link 
            href="/comparar"
            className="bg-white text-black px-6 py-2 rounded-xl font-black text-sm hover:bg-red-600 hover:text-white transition-all shadow-lg active:scale-95"
          >
            Comparar Agora
          </Link>
        </div>
      </div>
    </div>
  );
}
