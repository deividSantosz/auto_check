"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Car } from '../types/car';

interface CompareContextType {
  selectedCars: Car[];
  toggleCarSelection: (car: Car) => void;
  clearSelection: () => void;
  isCarSelected: (id: number) => boolean;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [selectedCars, setSelectedCars] = useState<Car[]>([]);

  // Carregar do localStorage ao iniciar
  useEffect(() => {
    const saved = localStorage.getItem('autoCheckCompare');
    if (saved) {
      try {
        setSelectedCars(JSON.parse(saved));
      } catch (e) {
        console.error("Erro ao carregar comparativo", e);
      }
    }
  }, []);

  // Salvar no localStorage sempre que mudar
  useEffect(() => {
    localStorage.setItem('autoCheckCompare', JSON.stringify(selectedCars));
  }, [selectedCars]);

  const toggleCarSelection = (car: Car) => {
    setSelectedCars(prev => {
      const isSelected = prev.find(c => c.id === car.id);
      if (isSelected) {
        return prev.filter(c => c.id !== car.id);
      }
      if (prev.length >= 3) {
        alert("Você pode comparar no máximo 3 carros por vez.");
        return prev;
      }
      return [...prev, car];
    });
  };

  const clearSelection = () => setSelectedCars([]);

  const isCarSelected = (id: number) => selectedCars.some(c => c.id === id);

  return (
    <CompareContext.Provider value={{ selectedCars, toggleCarSelection, clearSelection, isCarSelected }}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (context === undefined) {
    throw new Error('useCompare deve ser usado dentro de um CompareProvider');
  }
  return context;
}
