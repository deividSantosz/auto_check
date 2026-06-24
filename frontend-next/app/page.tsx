"use client";

import { useEffect, useState } from 'react';
import api from './services/api';
import type { Car } from './types/car';
import Link from 'next/link';
import Footer from './components/footer';
import { useCompare } from './context/compare-context';

export default function Home() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const { toggleCarSelection, isCarSelected } = useCompare();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMarca, setSelectedMarca] = useState("");
  const [maxPrice, setMaxPrice] = useState(300000);
  const [selectedAno, setSelectedAno] = useState("");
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
    const matchesSearch = 
      car.modelo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.marca.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesMarca = selectedMarca === "" || car.marca === selectedMarca;
    const matchesPrice = car.preco_fipe <= maxPrice;
    const matchesAno = selectedAno === "" || car.ano.toString() === selectedAno;
    const matchesCategoria = selectedCategoria === "" || car.categoria === selectedCategoria;
    
    const matchesCambio = selectedCambio === "" || 
      (selectedCambio === "auto" ? (car.cambio?.toLowerCase().includes('auto') || car.cambio?.toLowerCase().includes('cvt')) : 
                                   !(car.cambio?.toLowerCase().includes('auto') || car.cambio?.toLowerCase().includes('cvt')));

    const matchesEconomico = !onlyEconomico || (car.consumo_estrada && car.consumo_estrada > 14);
    const matchesPremium = !onlyPremium || car.preco_fipe > 100000;

    return matchesSearch && matchesMarca && matchesPrice && matchesAno && matchesCambio && matchesEconomico && matchesPremium && matchesCategoria;
  });

  const marcasUnicas = Array.from(new Set(cars.map(c => c.marca))).sort();
  const anosUnicos = Array.from(new Set(cars.map(c => c.ano.toString()))).sort((a, b) => b.localeCompare(a));
  const categoriasUnicas = Array.from(new Set(cars.map(c => c.categoria).filter(Boolean))).sort() as string[];

  const featuredCars = filteredCars.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#f8f6f3] flex flex-col">
      {/* 1. NAVBAR */}
      <nav className="flex items-center justify-between px-10 py-4 bg-white shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="text-red-600 text-2xl">🚗</div>
          <span className="text-xl font-bold text-gray-800 italic">AutoCheck</span>
        </div>
        <div className="hidden md:flex gap-8 text-gray-600 font-medium">
          <Link href="/" className="text-red-600">Início</Link>
          <Link href="/catalogo" className="hover:text-red-600 transition">Catálogo</Link>
          <Link href="#" className="hover:text-red-600 transition">Comparar</Link>
          <Link href="#" className="hover:text-red-600 transition">Sobre</Link>
        </div>
      </nav>

      {/* Conteúdo Principal */}
      <main className="flex-grow">
        {/* 2. HERO SECTION COM BUSCA E FILTROS */}
        <section className="flex flex-col items-center justify-center text-center py-20 px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 max-w-3xl leading-tight">
            Encontre o carro perfeito com informações confiáveis
          </h1>
          <p className="text-gray-600 mt-4 max-w-2xl text-lg">
            Consulte preços justos, problemas crônicos conhecidos e especificações detalhadas antes de comprar.
          </p>

          {/* Barra de Busca Original */}
          <div className="mt-10 flex w-full max-w-2xl shadow-lg rounded-xl overflow-hidden border border-gray-200 bg-white">
            <div className="flex items-center px-4 flex-1">
              <span className="text-gray-400 mr-2">🔍</span>
              <input 
                type="text" 
                placeholder="Busque por marca, modelo ou ano..." 
                className="w-full py-4 outline-none text-gray-700"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="bg-[#b11b22] text-white px-8 py-4 font-bold hover:bg-red-800 transition">
              Buscar
            </button>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-4 w-full max-w-4xl animate-in fade-in slide-in-from-top-4 duration-700">
            {/* Filtro Marca */}
            <select 
              className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-600 shadow-sm outline-none focus:ring-2 focus:ring-red-500 transition"
              value={selectedMarca}
              onChange={(e) => setSelectedMarca(e.target.value)}
            >
              <option value="">Todas as Marcas</option>
              {marcasUnicas.map(m => <option key={m} value={m}>{m}</option>)}
            </select>

            {/* Filtro Ano */}
            <select 
              className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-600 shadow-sm outline-none focus:ring-2 focus:ring-red-500 transition"
              value={selectedAno}
              onChange={(e) => setSelectedAno(e.target.value)}
            >
              <option value="">Todos os Anos</option>
              {anosUnicos.map(a => <option key={a} value={a}>{a}</option>)}
            </select>

            {/* Filtro Categoria */}
            <select 
              className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-600 shadow-sm outline-none focus:ring-2 focus:ring-red-500 transition"
              value={selectedCategoria}
              onChange={(e) => setSelectedCategoria(e.target.value)}
            >
              <option value="">Todas as Categorias</option>
              {categoriasUnicas.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            {/* Filtro Câmbio */}
            <select 
              className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-600 shadow-sm outline-none focus:ring-2 focus:ring-red-500 transition"
              value={selectedCambio}
              onChange={(e) => setSelectedCambio(e.target.value)}
            >
              <option value="">Todos os Câmbios</option>
              <option value="auto">🕹️ Automático/CVT</option>
              <option value="manual">Manual</option>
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

            {/* Filtro Preço */}
            <div className="bg-white border border-gray-200 rounded-lg px-4 py-1.5 flex items-center gap-3 shadow-sm">
              <span className="text-xs font-bold text-gray-400 uppercase">Preço até R$ {maxPrice.toLocaleString()}</span>
              <input 
                type="range" 
                min="20000" 
                max="300000" 
                step="5000"
                className="w-32 accent-red-600 cursor-pointer"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
            </div>
            
            {/* Botão de Limpar */}
            {(selectedMarca || selectedAno || selectedCambio || onlyEconomico || onlyPremium || maxPrice < 300000) && (
              <button 
                onClick={() => { 
                  setSelectedMarca(""); 
                  setSelectedAno(""); 
                  setSelectedCambio("");
                  setOnlyEconomico(false);
                  setOnlyPremium(false);
                  setMaxPrice(300000); 
                  setSearchTerm(""); 
                }}
                className="text-xs text-red-600 font-bold hover:underline"
              >
                Limpar Filtros
              </button>
            )}
          </div>

          {/* Legenda de Critérios */}
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-[11px] text-gray-400 uppercase tracking-wider font-bold">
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
        </section>

        {/* 3. LISTAGEM DE DESTAQUES */}
        <section className="max-w-[1200px] mx-auto px-10 pb-20">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800 italic">
              {searchTerm || selectedMarca || selectedAno ? 'Resultados da busca' : 'Carros em destaque'} 
            </h2>
            <Link href="/catalogo" className="text-gray-500 border border-gray-300 px-4 py-1 rounded hover:bg-[#b11b22] hover:text-white hover:border-[#b11b22] transition text-sm font-medium">
              Ver Todos
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1,2,3,4].map(i => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100 animate-pulse">
                  <div className="h-48 bg-gray-200" />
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
            {featuredCars.map(car => (
              <Link href={`/car/${car.id}`} key={car.id} className="group">
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-300 border border-gray-100 h-full flex flex-col">
                  
                  {/* Imagem do Carro */}
                  <div className="h-48 bg-gray-200 w-full relative overflow-hidden">
                    {car.imagem_url ? (
                      <img 
                        src={car.imagem_url} 
                        alt={car.modelo} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-xs">Sem Foto</div>
                    )}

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
                  
                  {/* Informações do Carro */}
                  <div className="p-5 flex flex-col flex-grow">
                    <span className="text-gray-400 text-[10px] font-bold uppercase mb-1">{car.ano}</span>
                    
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
                        <span title="Consumo na estrada superior a 14 km/l (Gasolina)" className="bg-green-50 text-green-700 text-[9px] font-bold px-2 py-0.5 rounded border border-green-100 cursor-help uppercase">🍃 Econômico</span>
                      )}

                      {car.categoria && (
                        <span className="bg-orange-50 text-orange-700 text-[9px] font-bold px-2 py-0.5 rounded border border-orange-100 uppercase">{car.categoria}</span>
                      )}
                    </div>

                    <h3 className="text-lg font-bold text-gray-800 line-clamp-1 group-hover:text-red-600 transition-colors">
                      {car.marca} {car.modelo}
                    </h3>
                    
                    <p className="text-[#b11b22] font-black text-xl mt-1">
                      R$ {car.preco_fipe.toLocaleString('pt-BR')}
                    </p>
                    
                    <div className="mt-4 pt-4 border-t border-gray-50 flex flex-col gap-2 flex-grow justify-end">
                      <div className="flex items-start gap-2 text-[11px]">
                        <span className="text-green-600 font-bold">✓</span>
                        <p className="text-gray-500 line-clamp-1 italic">{car.pontos_positivos}</p>
                      </div>
                      <div className="flex items-start gap-2 text-[11px]">
                        <span className="text-red-600 font-bold">!</span>
                        <p className="text-gray-500 line-clamp-1 italic">Crônico: {car.problemas_cronicos}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

            {featuredCars.length === 0 && !loading && (
            <div className="text-center py-20 text-gray-500 bg-white rounded-3xl border-2 border-dashed border-gray-100">
              Nenhum veículo encontrado para os filtros selecionados.
            </div>
          )}
          </>)}
        </section>
      </main>

      <Footer />
    </div>
  );
}