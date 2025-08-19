import React, { createContext, useContext, useState, useEffect } from 'react';
import { Evento, Miembro, ConsumoRegistro, GastoGeneral } from '../types';
import { faker } from '@faker-js/faker';

interface AppContextType {
  eventos: Evento[];
  miembros: Miembro[];
  consumos: ConsumoRegistro[];
  gastos: GastoGeneral[];
  eventoActual: Evento | null;
  setEventoActual: (evento: Evento | null) => void;
  agregarEvento: (evento: Omit<Evento, 'id'>) => void;
  actualizarEvento: (id: string, evento: Partial<Evento>) => void;
  eliminarEvento: (id: string) => void;
  agregarMiembro: (miembro: Omit<Miembro, 'id'>) => void;
  actualizarMiembro: (id: string, miembro: Partial<Miembro>) => void;
  eliminarMiembro: (id: string) => void;
  agregarConsumo: (consumo: Omit<ConsumoRegistro, 'id'>) => void;
  agregarGasto: (gasto: Omit<GastoGeneral, 'id'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [eventos, setEventos] = useState<Evento[]>([]);
  const [miembros, setMiembros] = useState<Miembro[]>([]);
  const [consumos, setConsumos] = useState<ConsumoRegistro[]>([]);
  const [gastos, setGastos] = useState<GastoGeneral[]>([]);
  const [eventoActual, setEventoActual] = useState<Evento | null>(null);

  // Generar datos de ejemplo al inicializar
  useEffect(() => {
    const eventoEjemplo: Evento = {
      id: '1',
      nombre: 'Fiestas Patronales San Juan 2025',
      fechaInicio: '2025-06-20',
      fechaFin: '2025-06-24',
      activo: true,
      cuotasBebida: 3.50,
      cuotaComida: 8.00,
      cuotaMixto: 10.50
    };

    const miembrosEjemplo: Miembro[] = Array.from({ length: 15 }, () => ({
      id: faker.string.uuid(),
      nombre: faker.person.fullName(),
      rol: faker.helpers.arrayElement(['admin', 'miembro', 'invitado']) as 'admin' | 'miembro' | 'invitado',
      activo: faker.datatype.boolean(),
      fechaIngreso: faker.date.past().toISOString().split('T')[0]
    }));

    setEventos([eventoEjemplo]);
    setMiembros(miembrosEjemplo);
    setEventoActual(eventoEjemplo);

    // Generar algunos consumos de ejemplo
    const consumosEjemplo: ConsumoRegistro[] = Array.from({ length: 30 }, () => ({
      id: faker.string.uuid(),
      miembroId: faker.helpers.arrayElement(miembrosEjemplo).id,
      eventoId: eventoEjemplo.id,
      fecha: faker.date.between({ from: eventoEjemplo.fechaInicio, to: eventoEjemplo.fechaFin }).toISOString().split('T')[0],
      tipo: faker.helpers.arrayElement(['bebida', 'comida', 'mixto']) as 'bebida' | 'comida' | 'mixto',
      cantidad: faker.number.int({ min: 1, max: 3 }),
      total: parseFloat(faker.commerce.price({ min: 3, max: 15, dec: 2 })),
      descripcion: faker.lorem.sentence()
    }));

    const gastosEjemplo: GastoGeneral[] = Array.from({ length: 10 }, () => ({
      id: faker.string.uuid(),
      eventoId: eventoEjemplo.id,
      fecha: faker.date.between({ from: eventoEjemplo.fechaInicio, to: eventoEjemplo.fechaFin }).toISOString().split('T')[0],
      categoria: faker.helpers.arrayElement(['Decoración', 'Bebidas', 'Comida', 'Música', 'Limpieza', 'Otros']),
      descripcion: faker.lorem.sentence(),
      importe: parseFloat(faker.commerce.price({ min: 50, max: 500, dec: 2 })),
      responsable: faker.person.fullName()
    }));

    setConsumos(consumosEjemplo);
    setGastos(gastosEjemplo);
  }, []);

  const agregarEvento = (evento: Omit<Evento, 'id'>) => {
    const nuevoEvento = { ...evento, id: faker.string.uuid() };
    setEventos(prev => [...prev, nuevoEvento]);
  };

  const actualizarEvento = (id: string, evento: Partial<Evento>) => {
    setEventos(prev => prev.map(e => e.id === id ? { ...e, ...evento } : e));
  };

  const eliminarEvento = (id: string) => {
    setEventos(prev => prev.filter(e => e.id !== id));
  };

  const agregarMiembro = (miembro: Omit<Miembro, 'id'>) => {
    const nuevoMiembro = { ...miembro, id: faker.string.uuid() };
    setMiembros(prev => [...prev, nuevoMiembro]);
  };

  const actualizarMiembro = (id: string, miembro: Partial<Miembro>) => {
    setMiembros(prev => prev.map(m => m.id === id ? { ...m, ...miembro } : m));
  };

  const eliminarMiembro = (id: string) => {
    setMiembros(prev => prev.filter(m => m.id !== id));
  };

  const agregarConsumo = (consumo: Omit<ConsumoRegistro, 'id'>) => {
    const nuevoConsumo = { ...consumo, id: faker.string.uuid() };
    setConsumos(prev => [...prev, nuevoConsumo]);
  };

  const agregarGasto = (gasto: Omit<GastoGeneral, 'id'>) => {
    const nuevoGasto = { ...gasto, id: faker.string.uuid() };
    setGastos(prev => [...prev, nuevoGasto]);
  };

  return (
    <AppContext.Provider value={{
      eventos,
      miembros,
      consumos,
      gastos,
      eventoActual,
      setEventoActual,
      agregarEvento,
      actualizarEvento,
      eliminarEvento,
      agregarMiembro,
      actualizarMiembro,
      eliminarMiembro,
      agregarConsumo,
      agregarGasto
    }}>
      {children}
    </AppContext.Provider>
  );
};
