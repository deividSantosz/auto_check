"use client";

import { useEffect, useState } from 'react';
import api from '../services/api';
import type { Car } from '../types/car';
import Link from 'next/link';
import Footer from '../components/footer';
import { useCompare } from '../context/compare-context';

export default function Catalogo() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const { toggleCarSelection, isCarSelected } = useCompare();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCambio, setSelectedCambio] = useState("");
  const [selectedCategoria, setSelectedCategoria] = useState("");
  const [onlyEconomico, setOnlyEconomico] = useState(false);
  const [onlyPremium, setOnlyPremium] = useState(false);

  useEffect(() => {
    api.get('/cars')
      .then(res => setCars(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const filteredCars = cars.filter(car => {
    const matchesSearch = car.modelo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          car.marca.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategoria = selectedCategoria === "" || car.categoria === selectedCategoria;

    const matchesCambio = selectedCambio === "" || 
      (selectedCambio === "auto" ? (car.cambio?.toLowerCase().includes('auto') || car.cambio?.toLowerCase().includes('cvt')) : 
                                   !(car.cambio?.toLowerCase().includes('auto') || car.cambio?.toLowerCase().includes('cvt')));

    const matchesEconomico = !onlyEconomico || (car.consumo_estrada && car.consumo_estrada > 14);
    const matchesPremium = !onlyPremium || car.preco_fipe > 100000;

    return matchesSearch && matchesCambio && matchesEconomico && matchesPremium && matchesCategoria;
  });

  const categoriasUnicas = Array.from(new Set(cars.map(c => c.categoria).filter(Boolean))).sort() as string[];

  return (
    <div className="min-h-screen bg-[#f8f6f3] flex flex-col">

      <nav className="flex items-center justify-between px-10 py-4 bg-white shadow-sm sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-2">
          <div className="text-red-600 text-2xl">🚗</div>
          <span className="text-xl font-bold text-gray-800">AutoCheck</span>
        </Link>
        <div className="flex-1 max-w-md mx-10">
            <input 
                type="text" 
                placeholder="Pesquisar no catálogo..." 
                className="w-full bg-gray-100 border-none rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-red-600 transition"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
        <Link href="/" className="text-gray-500 hover:text-red-600 font-medium text-sm">Voltar</Link>
      </nav>

      <main className="flex-grow max-w-[1200px] mx-auto px-10 py-12 w-full">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
                <h1 className="text-3xl font-black text-gray-900">Catálogo Completo</h1>
                <p className="text-gray-500 mt-2">Explorando {filteredCars.length} veículos encontrados</p>
            </div>

            <div className="flex flex-wrap gap-3">
                <select 
                    className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-600 shadow-sm outline-none focus:ring-2 focus:ring-red-500 transition"
                    value={selectedCambio}
                    onChange={(e) => setSelectedCambio(e.target.value)}
                >
                    <option value="">Todos os Câmbios</option>
                    <option value="auto">🕹️ Automático/CVT</option>
                    <option value="manual">Manual</option>
                </select>

                <select 
                    className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-600 shadow-sm outline-none focus:ring-2 focus:ring-red-500 transition"
                    value={selectedCategoria}
                    onChange={(e) => setSelectedCategoria(e.target.value)}
                >
                    <option value="">Todas as Categorias</option>
                    {categoriasUnicas.map(c => <option key={c} value={c}>{c}</option>)}
                </select>

                <button 
                    onClick={() => setOnlyEconomico(!onlyEconomico)}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition ${onlyEconomico ? 'bg-green-600 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:bg-green-50'}`}
                >
                    🍃 Econômicos
                </button>

                <button 
                    onClick={() => setOnlyPremium(!onlyPremium)}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition ${onlyPremium ? 'bg-purple-600 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:bg-purple-50'}`}
                >
                    💎 Premium
                </button>

                {(selectedCambio || onlyEconomico || onlyPremium) && (
                    <button 
                        onClick={() => { setSelectedCambio(""); setOnlyEconomico(false); setOnlyPremium(false); }}
                        className="text-xs text-red-600 font-bold hover:underline"
                    >
                        Limpar Filtros
                    </button>
                )}
            </div>
        </div>

        {/* Legenda de Critérios */}
        <div className="mb-10 flex flex-wrap gap-6 text-[10px] text-gray-400 uppercase tracking-wider font-bold bg-white p-4 rounded-xl border border-gray-100 shadow-sm w-fit">
            <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                <span>🍃 Econômico: +14km/l estrada</span>
            </div>
            <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                <span>💎 Premium: FIPE &gt; R$ 100k</span>
            </div>
            <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                <span>🔵 Custo-Benefício: FIPE &lt; R$ 100k</span>
            </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1,2,3,4,5,6,7,8].map(i => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100 animate-pulse">
                <div className="h-40 bg-gray-200" />
                <div className="p-5 space-y-3">
                  <div className="h-3 bg-gray-200 rounded w-1/4" />
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-6 bg-gray-200 rounded w-1/2" />
                  <div className="h-3 bg-gray-200 rounded w-full" />
                  <div className="h-3 bg-gray-200 rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : (<>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCars.map(car => (
            <Link href={`/car/${car.id}`} key={car.id} className="group">
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-300 border border-gray-100 h-full flex flex-col relative">
                <div className="h-40 bg-gray-200 w-full relative overflow-hidden">
                  <img src={car.imagem_url || "https://via.placeholder.com/400x300?text=Sem+Foto"} alt={car.modelo} className="w-full h-full object-cover" />
                  
                  {/* Botão Comparar */}
                  <button
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleCarSelection(car);
                    }}
                    className={`absolute top-3 right-3 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all shadow-md backdrop-blur-sm
                        ${isCarSelected(car.id) 
                            ? 'bg-red-600 text-white border border-red-500' 
                            : 'bg-white/90 text-gray-900 border border-gray-100 hover:bg-red-600 hover:text-white'}`}
                  >
                    {isCarSelected(car.id) ? '✓ Selecionado' : '+ Comparar'}
                  </button>
                </div>
                
                <div className="p-5 flex flex-col flex-grow">
                  {/* --- SEÇÃO DE BADGES --- */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {car.preco_fipe > 100000 ? (
                      <span title="Veículo com valor FIPE acima de R$ 100.000" className="bg-purple-50 text-purple-700 text-[9px] font-bold px-2 py-0.5 rounded border border-purple-100 cursor-help uppercase">Premium</span>
                    ) : (
                      <span title="Veículo com valor FIPE até R$ 100.000" className="bg-blue-50 text-blue-700 text-[9px] font-bold px-2 py-0.5 rounded border border-blue-100 cursor-help uppercase">Custo-Benefício</span>
                    )}
                    
                    {car.cambio && (
                      <span className="bg-gray-50 text-gray-600 text-[9px] font-bold px-2 py-0.5 rounded border border-gray-100 uppercase">
                         {car.cambio.toLowerCase().includes('auto') || car.cambio.toLowerCase().includes('cvt') ? '🕹️ Auto' : 'Manual'}
                      </span>
                    )}

                    {car.consumo_estrada && car.consumo_estrada > 14 && (
                      <span title="Consumo na estrada superior a 14 km/l (Gasolina)" className="bg-green-50 text-green-700 text-[9px] font-bold px-2 py-0.5 rounded border border-green-100 uppercase">🍃 Econômico</span>
                    )}

                    {car.categoria && (
                        <span className="bg-orange-50 text-orange-700 text-[9px] font-bold px-2 py-0.5 rounded border border-orange-100 uppercase">{car.categoria}</span>
                    )}
                    </div>

                  <h3 className="text-md font-bold text-gray-800 line-clamp-1 group-hover:text-red-600 transition-colors">
                    {car.marca} {car.modelo}
                  </h3>
                  <p className="text-[#b11b22] font-black text-lg mt-1">
                    R$ {car.preco_fipe.toLocaleString('pt-BR')}
                  </p>
                  
                  <div className="mt-4 pt-4 border-t border-gray-50 flex flex-col gap-2 flex-grow justify-end">
                    <div className="flex items-start gap-2 text-[10px]">
                      <span className="text-green-600 font-bold">✓</span>
                      <p className="text-gray-500 line-clamp-1 italic">{car.pontos_positivos}</p>
                    </div>
                    <div className="flex items-start gap-2 text-[10px]">
                      <span className="text-red-600 font-bold">!</span>
                      <p className="text-gray-500 line-clamp-1 italic">Crônico: {car.problemas_cronicos}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredCars.length === 0 && !loading && (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100 italic text-gray-400">
            Nenhum carro encontrado para sua busca.
          </div>
        )}
        </>)}
      </main>

      <Footer />
    </div>
  );
}