import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Calendar,
  Euro,
  Activity
} from 'lucide-react';
import { format, parseISO, eachDayOfInterval } from 'date-fns';
import { es } from 'date-fns/locale';

const Dashboard: React.FC = () => {
  const { eventoActual, miembros, consumos, gastos } = useApp();

  // Calcular estadísticas
  const totalIngresos = consumos.reduce((sum, consumo) => sum + consumo.total, 0);
  const totalGastos = gastos.reduce((sum, gasto) => sum + gasto.importe, 0);
  const balance = totalIngresos - totalGastos;
  const miembrosActivos = miembros.filter(m => m.activo).length;

  // Calcular aforo diario
  const aforoDiario = eventoActual ? eachDayOfInterval({
    start: parseISO(eventoActual.fechaInicio),
    end: parseISO(eventoActual.fechaFin)
  }).map(fecha => {
    const fechaStr = format(fecha, 'yyyy-MM-dd');
    const miembrosDelDia = new Set(
      consumos
        .filter(c => c.fecha === fechaStr)
        .map(c => c.miembroId)
    ).size;
    
    return {
      fecha: fechaStr,
      dia: format(fecha, 'EEEE', { locale: es }),
      aforo: miembrosDelDia
    };
  }) : [];

  const StatCard = ({ 
    title, 
    value, 
    icon: Icon, 
    trend, 
    color = 'blue' 
  }: {
    title: string;
    value: string | number;
    icon: any;
    trend?: 'up' | 'down';
    color?: 'blue' | 'green' | 'red' | 'purple';
  }) => {
    const colorClasses = {
      blue: 'bg-blue-50 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400',
      green: 'bg-green-50 text-green-600 dark:bg-green-900/50 dark:text-green-400',
      red: 'bg-red-50 text-red-600 dark:bg-red-900/50 dark:text-red-400',
      purple: 'bg-purple-50 text-purple-600 dark:bg-purple-900/50 dark:text-purple-400'
    };

    return (
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">{value}</p>
          </div>
          <div className={`p-3 rounded-full ${colorClasses[color]}`}>
            <Icon size={24} />
          </div>
        </div>
        {trend && (
          <div className="flex items-center mt-4">
            {trend === 'up' ? (
              <TrendingUp className="text-green-500" size={16} />
            ) : (
              <TrendingDown className="text-red-500" size={16} />
            )}
            <span className={`text-sm ml-1 ${
              trend === 'up' ? 'text-green-500' : 'text-red-500'
            }`}>
              {trend === 'up' ? 'Crecimiento' : 'Descenso'}
            </span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border dark:border-gray-700">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Dashboard</h1>
        {eventoActual && (
          <p className="text-gray-600 dark:text-gray-400">
            {eventoActual.nombre} • {format(parseISO(eventoActual.fechaInicio), 'dd MMM', { locale: es })} - {format(parseISO(eventoActual.fechaFin), 'dd MMM yyyy', { locale: es })}
          </p>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Balance Total"
          value={`€${balance.toFixed(2)}`}
          icon={Euro}
          color={balance >= 0 ? 'green' : 'red'}
          trend={balance >= 0 ? 'up' : 'down'}
        />
        <StatCard
          title="Ingresos"
          value={`€${totalIngresos.toFixed(2)}`}
          icon={TrendingUp}
          color="green"
        />
        <StatCard
          title="Gastos"
          value={`€${totalGastos.toFixed(2)}`}
          icon={TrendingDown}
          color="red"
        />
        <StatCard
          title="Miembros Activos"
          value={miembrosActivos}
          icon={Users}
          color="purple"
        />
      </div>

      {/* Aforo Diario */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
          <Activity className="mr-2" size={20} />
          Aforo Diario
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {aforoDiario.map((dia) => (
            <div key={dia.fecha} className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 capitalize">{dia.dia}</p>
              <p className="text-xs text-gray-500 mb-2">
                {format(parseISO(dia.fecha), 'dd MMM', { locale: es })}
              </p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{dia.aforo}</p>
              <p className="text-xs text-gray-500">miembros</p>
            </div>
          ))}
        </div>
      </div>

      {/* Resumen de Consumos por Tipo */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Consumos por Tipo</h2>
          <div className="space-y-3">
            {['bebida', 'comida', 'mixto'].map(tipo => {
              const consumosTipo = consumos.filter(c => c.tipo === tipo);
              const total = consumosTipo.reduce((sum, c) => sum + c.total, 0);
              const cantidad = consumosTipo.reduce((sum, c) => sum + c.cantidad, 0);
              
              return (
                <div key={tipo} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100 capitalize">{tipo}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{cantidad} unidades</p>
                  </div>
                  <p className="font-semibold text-blue-600 dark:text-blue-400">€{total.toFixed(2)}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Gastos por Categoría</h2>
          <div className="space-y-3">
            {['Decoración', 'Bebidas', 'Comida', 'Música', 'Limpieza', 'Otros'].map(categoria => {
              const gastosCategoria = gastos.filter(g => g.categoria === categoria);
              const total = gastosCategoria.reduce((sum, g) => sum + g.importe, 0);
              
              if (total === 0) return null;
              
              return (
                <div key={categoria} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">{categoria}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{gastosCategoria.length} gastos</p>
                  </div>
                  <p className="font-semibold text-red-600 dark:text-red-400">€{total.toFixed(2)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
