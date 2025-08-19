import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Users, Plus, Edit3, Trash2, Calendar as CalendarIcon, UserCheck, UserX } from 'lucide-react';
import MiembroForm from './MiembroForm';
import { Miembro } from '../../types';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';

const MiembrosList: React.FC = () => {
  const { miembros, eliminarMiembro, actualizarMiembro } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [editingMiembro, setEditingMiembro] = useState<Miembro | null>(null);
  const [filter, setFilter] = useState('all');

  const filteredMiembros = miembros.filter(miembro => {
    if (filter === 'active') return miembro.activo;
    if (filter === 'inactive') return !miembro.activo;
    return true;
  });

  const handleEdit = (miembro: Miembro) => {
    setEditingMiembro(miembro);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este miembro?')) {
      eliminarMiembro(id);
    }
  };

  const toggleActivo = (miembro: Miembro) => {
    actualizarMiembro(miembro.id, { activo: !miembro.activo });
  };

  const getRolColor = (rol: string) => {
    switch (rol) {
      case 'admin': return 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300';
      case 'miembro': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300';
      case 'invitado': return 'bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
          <Users className="mr-2" size={28} />
          Gestión de Miembros
        </h1>
        <div className="flex items-center space-x-3">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
          >
            <option value="all">Todos</option>
            <option value="active">Activos</option>
            <option value="inactive">Inactivos</option>
          </select>
          <button
            onClick={() => {
              setEditingMiembro(null);
              setShowForm(true);
            }}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="mr-2" size={18} />
            Nuevo Miembro
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Miembros</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{miembros.length}</p>
            </div>
            <Users className="text-blue-600 dark:text-blue-400" size={24} />
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Activos</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">{miembros.filter(m => m.activo).length}</p>
            </div>
            <UserCheck className="text-green-600 dark:text-green-400" size={24} />
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Inactivos</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">{miembros.filter(m => !m.activo).length}</p>
            </div>
            <UserX className="text-red-600 dark:text-red-400" size={24} />
          </div>
        </div>
      </div>

      {/* Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMiembros.map((miembro) => (
          <div key={miembro.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border dark:border-gray-700">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {miembro.nombre}
                </h3>
                <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getRolColor(miembro.rol)}`}>
                  {miembro.rol}
                </span>
              </div>
              <div className={`w-3 h-3 rounded-full ${miembro.activo ? 'bg-green-500' : 'bg-red-500'}`} />
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <CalendarIcon size={14} className="mr-2" />
                Ingreso: {format(parseISO(miembro.fechaIngreso), 'dd MMM yyyy', { locale: es })}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => toggleActivo(miembro)}
                className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  miembro.activo
                    ? 'bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/50 dark:text-red-300 dark:hover:bg-red-800/60'
                    : 'bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/50 dark:text-green-300 dark:hover:bg-green-800/60'
                }`}
              >
                {miembro.activo ? 'Desactivar' : 'Activar'}
              </button>
              <button
                onClick={() => handleEdit(miembro)}
                className="p-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/50 rounded-lg transition-colors"
              >
                <Edit3 size={16} />
              </button>
              <button
                onClick={() => handleDelete(miembro.id)}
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
        <MiembroForm
          miembro={editingMiembro}
          onClose={() => {
            setShowForm(false);
            setEditingMiembro(null);
          }}
        />
      )}
    </div>
  );
};

export default MiembrosList;
