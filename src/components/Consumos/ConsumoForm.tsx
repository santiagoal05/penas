import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X } from 'lucide-react';

interface ConsumoFormProps {
  onClose: () => void;
}

const ConsumoForm: React.FC<ConsumoFormProps> = ({ onClose }) => {
  const { agregarConsumo, miembros, eventoActual } = useApp();
  const [formData, setFormData] = useState({
    miembroId: '',
    fecha: new Date().toISOString().split('T')[0],
    tipo: 'bebida' as 'bebida' | 'comida' | 'mixto',
    cantidad: 1,
    descripcion: ''
  });

  const miembrosActivos = miembros.filter(m => m.activo);

  const calculateTotal = () => {
    if (!eventoActual) return 0;
    
    switch (formData.tipo) {
      case 'bebida':
        return eventoActual.cuotasBebida * formData.cantidad;
      case 'comida':
        return eventoActual.cuotaComida * formData.cantidad;
      case 'mixto':
        return eventoActual.cuotaMixto * formData.cantidad;
      default:
        return 0;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!eventoActual) {
      alert('No hay un evento activo seleccionado');
      return;
    }

    const total = calculateTotal();
    
    agregarConsumo({
      ...formData,
      eventoId: eventoActual.id,
      total
    });
    
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseInt(value) || 0 : value
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Registrar Consumo
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Miembro
            </label>
            <select
              name="miembroId"
              value={formData.miembroId}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
            >
              <option value="">Seleccionar miembro</option>
              {miembrosActivos.map((miembro) => (
                <option key={miembro.id} value={miembro.id}>
                  {miembro.nombre}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Fecha
            </label>
            <input
              type="date"
              name="fecha"
              value={formData.fecha}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Tipo de Consumo
              </label>
              <select
                name="tipo"
                value={formData.tipo}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
              >
                <option value="bebida">Bebida</option>
                <option value="comida">Comida</option>
                <option value="mixto">Mixto</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Cantidad
              </label>
              <input
                type="number"
                name="cantidad"
                value={formData.cantidad}
                onChange={handleChange}
                min="1"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Descripción (opcional)
            </label>
            <textarea
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder-gray-400"
              placeholder="Detalles adicionales..."
            />
          </div>

          {/* Resumen del cálculo */}
          <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600 dark:text-gray-400">Cuota por unidad:</span>
              <span className="font-medium text-gray-800 dark:text-gray-200">
                €{eventoActual ? (formData.tipo === 'bebida' ? eventoActual.cuotasBebida : formData.tipo === 'comida' ? eventoActual.cuotaComida : eventoActual.cuotaMixto).toFixed(2) : '0.00'}
              </span>
            </div>
            <div className="flex justify-between items-center text-sm mt-1">
              <span className="text-gray-600 dark:text-gray-400">Cantidad:</span>
              <span className="font-medium text-gray-800 dark:text-gray-200">{formData.cantidad}</span>
            </div>
            <hr className="my-2 border-gray-200 dark:border-gray-600" />
            <div className="flex justify-between items-center">
              <span className="font-semibold text-gray-900 dark:text-gray-100">Total:</span>
              <span className="font-bold text-blue-600 dark:text-blue-400">€{calculateTotal().toFixed(2)}</span>
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Registrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ConsumoForm;
