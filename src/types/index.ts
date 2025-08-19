export interface Evento {
  id: string;
  nombre: string;
  fechaInicio: string;
  fechaFin: string;
  activo: boolean;
  cuotasBebida: number;
  cuotaComida: number;
  cuotaMixto: number;
}

export interface Miembro {
  id: string;
  nombre: string;
  rol: 'admin' | 'miembro' | 'invitado';
  activo: boolean;
  fechaIngreso: string;
}

export interface ConsumoRegistro {
  id: string;
  miembroId: string;
  eventoId: string;
  fecha: string;
  tipo: 'bebida' | 'comida' | 'mixto';
  cantidad: number;
  total: number;
  descripcion?: string;
}

export interface GastoGeneral {
  id: string;
  eventoId: string;
  fecha: string;
  categoria: string;
  descripcion: string;
  importe: number;
  responsable: string;
}

export interface ResumenFinanciero {
  totalIngresos: number;
  totalGastos: number;
  balance: number;
  aforoDiario: { [fecha: string]: number };
}
