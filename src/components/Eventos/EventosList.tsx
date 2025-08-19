import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Calendar, Plus, Edit3, Trash2, CheckCircle } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import EventoForm from './EventoForm';

const EventosList: React.FC = () => {
  const { eventos, eliminarEvento, setEventoActual, eventoActual } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [editingEvento, setEditingEvento] = useState(null);

  const handleEdit = (evento: any) => {
    setEditingEvento(evento);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este evento?')) {
      eliminarEvento(id);
    }
  };

  const handleSetActive = (evento: any) => {
    setEventoActual(evento);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
          <Calendar className="mr-2" size={28} />
          Gestión de Eventos
        </h1>
        <button
          onClick={() => {
            setEditingEvento(null);
            setShowForm(true);
          }}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="mr-2" size={18} />
          Nuevo Evento
        </button>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {eventos.map((evento) => (
          <div key={evento.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border dark:border-gray-700">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                  {evento.nombre}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {format(parseISO(evento.fechaInicio), 'dd MMM', { locale: es })} - {format(parseISO(evento.fechaFin), 'dd MMM yyyy', { locale: es })}
                </p>
              </div>
              {eventoActual?.id === evento.id && (
                <div className="flex items-center text-green-600 dark:text-green-400">
                  <CheckCircle size={20} />
                  <span className="ml-1 text-sm font-medium">Activo</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2 mb-4 text-sm">
              <div className="text-center p-2 bg-blue-50 dark:bg-blue-900/50 rounded">
                <p className="font-medium text-blue-600 dark:text-blue-400">€{evento.cuotasBebida}</p>
                <p className="text-gray-600 dark:text-gray-400">Bebida</p>
              </div>
              <div className="text-center p-2 bg-orange-50 dark:bg-orange-900/50 rounded">
                <p className="font-medium text-orange-600 dark:text-orange-400">€{evento.cuotaComida}</p>
                <p className="text-gray-600 dark:text-gray-400">Comida</p>
              </div>
              <div className="text-center p-2 bg-purple-50 dark:bg-purple-900/50 rounded">
                <p className="font-medium text-purple-600 dark:text-purple-400">€{evento.cuotaMixto}</p>
                <p className="text-gray-600 dark:text-gray-400">Mixto</p>
              </div>
            </div>

            <div className="flex space-x-2">
              {eventoActual?.id !== evento.id && (
                <button
                  onClick={() => handleSetActive(evento)}
                  className="flex-1 px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 dark:bg-green-900/50 dark:text-green-300 dark:hover:bg-green-800/60 transition-colors text-sm font-medium"
                >
                  Activar
                </button>
              )}
              <button
                onClick={() => handleEdit(evento)}
                className="p-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/50 rounded-lg transition-colors"
              >
                <Edit3 size={16} />
              </button>
              <button
                onClick={() => handleDelete(evento.id)}
                className="p-2 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/50 rounded-lg transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Form Modal */}
      {showForm && (
        <EventoForm
          evento={editingEvento}
          onClose={() => {
            setShowForm(false);
            setEditingEvento(null);
          }}
        />
      )}
    </div>
  );
};

export default EventosList;
