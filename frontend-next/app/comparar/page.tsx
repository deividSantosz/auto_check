"use client";

import { useCompare } from '../context/compare-context';
import Link from 'next/link';
import Footer from '../components/footer';

export default function CompararPage() {
  const { selectedCars, toggleCarSelection } = useCompare();

  if (selectedCars.length === 0) {
    return (
      <div className="min-h-screen bg-[#f8f6f3] flex flex-col items-center justify-center p-10">
        <div className="text-6xl mb-6">⚖️</div>
        <h1 className="text-2xl font-bold text-gray-800">Nenhum carro selecionado</h1>
        <p className="text-gray-500 mt-2 text-center max-w-md">
          Volte ao catálogo e selecione até 3 veículos para ver um comparativo técnico detalhado entre eles.
        </p>
        <Link href="/catalogo" className="mt-8 bg-red-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-red-700 transition">
          Ir para o Catálogo
        </Link>
      </div>
    );
  }

  const specs = [
    { label: 'Preço FIPE', key: 'preco_fipe', format: (v: number) => `R$ ${v.toLocaleString('pt-BR')}` },
    { label: 'Ano', key: 'ano' },
    { label: 'Motorização', key: 'motorizacao' },
    { label: 'Câmbio', key: 'cambio' },
    { label: 'Potência', key: 'cavalaria' },
    { label: 'Torque', key: 'torque' },
    { label: 'Consumo Cidade', key: 'consumo_cidade', format: (v: number) => `${v} km/l` },
    { label: 'Consumo Estrada', key: 'consumo_estrada', format: (v: number) => `${v} km/l` },
    { label: 'Tração', key: 'tracao' },
    { label: 'Cilindrada', key: 'cilindrada' },
    { label: 'Alimentação', key: 'alimentacao' },
    { label: 'Manutenção', key: 'custo_manutencao' },
  ];

  return (
    <div className="min-h-screen bg-[#f8f6f3] flex flex-col">
      <nav className="bg-white px-10 py-4 shadow-sm flex items-center justify-between sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-2">
          <div className="text-red-600 text-2xl">🚗</div>
          <span className="text-xl font-bold text-gray-800">AutoCheck</span>
        </Link>
        <Link href="/catalogo" className="text-gray-500 hover:text-red-600 font-medium text-sm">Adicionar mais carros</Link>
      </nav>

      <main className="flex-grow max-w-[1200px] mx-auto px-6 py-12 w-full">
        <h1 className="text-3xl font-black text-gray-900 mb-2">Comparativo Técnico</h1>
        <p className="text-gray-500 mb-10">Análise lado a lado dos modelos selecionados</p>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse table-fixed">
              <thead>
                <tr className="border-bottom-2 border-gray-100">
                  <th className="p-6 bg-gray-50 w-48 text-left"></th>
                  {selectedCars.map(car => (
                    <th key={car.id} className="p-6 text-center relative group border-l border-gray-50">
                      <button 
                        onClick={() => toggleCarSelection(car)}
                        className="absolute top-4 right-4 text-gray-300 hover:text-red-600 transition-colors"
                        title="Remover"
                      >
                        ✕
                      </button>
                      <div className="h-32 mb-4 rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center">
                        <img src={car.imagem_url} alt={car.modelo} className="max-w-full max-h-full object-contain" />
                      </div>
                      <h3 className="font-black text-gray-900 leading-tight uppercase tracking-tighter">
                        {car.marca} <br/> <span className="text-red-600">{car.modelo}</span>
                      </h3>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {specs.map((spec, idx) => (
                  <tr key={spec.key} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                    <td className="p-4 pl-8 font-bold text-gray-400 text-xs uppercase tracking-widest border-r border-gray-50">
                      {spec.label}
                    </td>
                    {selectedCars.map(car => (
                      <td key={car.id} className="p-4 text-center font-bold text-gray-700 text-sm">
                        {spec.format ? spec.format((car as any)[spec.key]) : (car as any)[spec.key] || '-'}
                      </td>
                    ))}
                  </tr>
                ))}
                
                {/* Seções de Texto Grande */}
                <tr className="bg-white border-t-2 border-gray-100">
                  <td className="p-6 pl-8 font-bold text-gray-400 text-xs uppercase tracking-widest border-r border-gray-50 align-top">
                    Pontos Positivos
                  </td>
                  {selectedCars.map(car => (
                    <td key={car.id} className="p-6 text-xs text-gray-600 leading-relaxed text-left italic">
                      <span className="text-green-600 font-bold block mb-1">✓</span>
                      {car.pontos_positivos}
                    </td>
                  ))}
                </tr>

                <tr className="bg-gray-50/50">
                  <td className="p-6 pl-8 font-bold text-gray-400 text-xs uppercase tracking-widest border-r border-gray-50 align-top">
                    Pontos Negativos
                  </td>
                  {selectedCars.map(car => (
                    <td key={car.id} className="p-6 text-xs text-gray-600 leading-relaxed text-left italic">
                      <span className="text-red-400 font-bold block mb-1">✗</span>
                      {car.pontos_negativos}
                    </td>
                  ))}
                </tr>

                <tr className="bg-white">
                  <td className="p-6 pl-8 font-bold text-gray-400 text-xs uppercase tracking-widest border-r border-gray-50 align-top">
                    Problemas Crônicos
                  </td>
                  {selectedCars.map(car => (
                    <td key={car.id} className="p-6 text-xs text-red-700 bg-red-50/30 leading-relaxed text-left font-medium">
                       <span className="text-red-600 font-black block mb-1">! ATENÇÃO</span>
                      {car.problemas_cronicos}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
