import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Wine, Plus, Calendar } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import ConsumoForm from './ConsumoForm';

const ConsumosList: React.FC = () => {
  const { consumos, miembros } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');

  const filteredConsumos = selectedDate 
    ? consumos.filter(c => c.fecha === selectedDate)
    : consumos;

  const getMiembroNombre = (miembroId: string) => {
    const miembro = miembros.find(m => m.id === miembroId);
    return miembro ? miembro.nombre : 'Miembro no encontrado';
  };

  const getTipoColor = (tipo: string) => {
    switch (tipo) {
      case 'bebida': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300';
      case 'comida': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300';
      case 'mixto': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-200';
    }
  };

  // Agrupar consumos por fecha
  const consumosPorFecha = filteredConsumos.reduce((acc, consumo) => {
    const fecha = consumo.fecha;
    if (!acc[fecha]) {
      acc[fecha] = [];
    }
    acc[fecha].push(consumo);
    return acc;
  }, {} as { [key: string]: typeof consumos });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
          <Wine className="mr-2" size={28} />
          Registro de Consumos
        </h1>
        <div className="flex items-center space-x-3">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
            placeholder="Filtrar por fecha"
          />
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="mr-2" size={18} />
            Nuevo Consumo
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border dark:border-gray-700">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {filteredConsumos.filter(c => c.tipo === 'bebida').length}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Bebidas</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border dark:border-gray-700">
          <div className="text-center">
            <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
              {filteredConsumos.filter(c => c.tipo === 'comida').length}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Comidas</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border dark:border-gray-700">
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {filteredConsumos.filter(c => c.tipo === 'mixto').length}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Mixtos</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border dark:border-gray-700">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">
              €{filteredConsumos.reduce((sum, c) => sum + c.total, 0).toFixed(2)}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
          </div>
        </div>
      </div>

      {/* Consumos agrupados por fecha */}
      <div className="space-y-6">
        {Object.entries(consumosPorFecha)
          .sort(([a], [b]) => new Date(b).getTime() - new Date(a).getTime())
          .map(([fecha, consumosDelDia]) => (
          <div key={fecha} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border dark:border-gray-700">
            <div className="p-4 border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50 rounded-t-xl">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 flex items-center">
                  <Calendar className="mr-2" size={20} />
                  {format(parseISO(fecha), 'EEEE, dd MMMM yyyy', { locale: es })}
                </h3>
                <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                  <span>{consumosDelDia.length} consumos</span>
                  <span>€{consumosDelDia.reduce((sum, c) => sum + c.total, 0).toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {consumosDelDia.map((consumo) => (
                  <div key={consumo.id} className="p-4 border dark:border-gray-700 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-gray-100">
                        {getMiembroNombre(consumo.miembroId)}
                      </h4>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTipoColor(consumo.tipo)}`}>
                        {consumo.tipo}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <p>Cantidad: {consumo.cantidad}</p>
                      <p className="font-semibold text-green-600 dark:text-green-400">Total: €{consumo.total.toFixed(2)}</p>
                      {consumo.descripcion && (
                        <p className="text-xs text-gray-500">{consumo.descripcion}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {Object.keys(consumosPorFecha).length === 0 && (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-sm border dark:border-gray-700">
          <Wine className="mx-auto text-gray-300 dark:text-gray-600 mb-4" size={48} />
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">No hay consumos registrados</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {selectedDate ? 'No hay consumos para la fecha seleccionada' : 'Comienza registrando el primer consumo'}
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Registrar Consumo
          </button>
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <ConsumoForm
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
};

export default ConsumosList;
