import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Receipt, Plus, Calendar, Filter } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import GastoForm from './GastoForm';

const GastosList: React.FC = () => {
  const { gastos } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [selectedCategoria, setSelectedCategoria] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  const categorias = ['Decoración', 'Bebidas', 'Comida', 'Música', 'Limpieza', 'Otros'];

  const filteredGastos = gastos.filter(gasto => {
    const matchCategoria = !selectedCategoria || gasto.categoria === selectedCategoria;
    const matchDate = !selectedDate || gasto.fecha === selectedDate;
    return matchCategoria && matchDate;
  });

  const totalGastos = filteredGastos.reduce((sum, gasto) => sum + gasto.importe, 0);

  // Agrupar gastos por fecha
  const gastosPorFecha = filteredGastos.reduce((acc, gasto) => {
    const fecha = gasto.fecha;
    if (!acc[fecha]) {
      acc[fecha] = [];
    }
    acc[fecha].push(gasto);
    return acc;
  }, {} as { [key: string]: typeof gastos });

  const getCategoriaColor = (categoria: string) => {
    const colors = {
      'Decoración': 'bg-pink-100 text-pink-800 dark:bg-pink-900/50 dark:text-pink-300',
      'Bebidas': 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
      'Comida': 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300',
      'Música': 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
      'Limpieza': 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
      'Otros': 'bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-200',
    };
    return colors[categoria as keyof typeof colors] || 'bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-200';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
          <Receipt className="mr-2" size={28} />
          Registro de Gastos
        </h1>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="mr-2" size={18} />
          Nuevo Gasto
        </button>
      </div>

      {/* Filtros */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border dark:border-gray-700">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center space-x-2 flex-shrink-0">
            <Filter size={16} className="text-gray-500" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Filtros:</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <select
              value={selectedCategoria}
              onChange={(e) => setSelectedCategoria(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
            >
              <option value="">Todas las categorías</option>
              {categorias.map((categoria) => (
                <option key={categoria} value={categoria}>{categoria}</option>
              ))}
            </select>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
            />
            {(selectedCategoria || selectedDate) && (
              <button
                onClick={() => {
                  setSelectedCategoria('');
                  setSelectedDate('');
                }}
                className="px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 underline"
              >
                Limpiar filtros
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Resumen */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border dark:border-gray-700">
          <div className="text-center">
            <p className="text-2xl font-bold text-red-600 dark:text-red-400">€{totalGastos.toFixed(2)}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Gastos</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border dark:border-gray-700">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{filteredGastos.length}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Número de Gastos</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border dark:border-gray-700">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">
              €{filteredGastos.length > 0 ? (totalGastos / filteredGastos.length).toFixed(2) : '0.00'}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Promedio</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border dark:border-gray-700">
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {new Set(filteredGastos.map(g => g.categoria)).size}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Categorías</p>
          </div>
        </div>
      </div>

      {/* Gastos agrupados por fecha */}
      <div className="space-y-6">
        {Object.entries(gastosPorFecha)
          .sort(([a], [b]) => new Date(b).getTime() - new Date(a).getTime())
          .map(([fecha, gastosDelDia]) => (
          <div key={fecha} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border dark:border-gray-700">
            <div className="p-4 border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50 rounded-t-xl">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 flex items-center">
                  <Calendar className="mr-2" size={20} />
                  {format(parseISO(fecha), 'EEEE, dd MMMM yyyy', { locale: es })}
                </h3>
                <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                  <span>{gastosDelDia.length} gastos</span>
                  <span className="font-semibold text-red-600 dark:text-red-400">
                    €{gastosDelDia.reduce((sum, g) => sum + g.importe, 0).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="p-4">
              <div className="space-y-3">
                {gastosDelDia.map((gasto) => (
                  <div key={gasto.id} className="p-4 border dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getCategoriaColor(gasto.categoria)}`}>
                            {gasto.categoria}
                          </span>
                          <h4 className="font-medium text-gray-900 dark:text-gray-100">{gasto.descripcion}</h4>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Responsable: {gasto.responsable}</p>
                      </div>
                      <div className="text-right flex-shrink-0 pt-1 sm:pt-0">
                        <p className="text-lg font-semibold text-red-600 dark:text-red-400">€{gasto.importe.toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {Object.keys(gastosPorFecha).length === 0 && (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-sm border dark:border-gray-700">
          <Receipt className="mx-auto text-gray-300 dark:text-gray-600 mb-4" size={48} />
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">No hay gastos registrados</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {selectedCategoria || selectedDate ? 'No hay gastos que coincidan con los filtros seleccionados' : 'Comienza registrando el primer gasto'}
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Registrar Gasto
          </button>
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <GastoForm onClose={() => setShowForm(false)} />
      )}
    </div>
  );
};

export default GastosList;
