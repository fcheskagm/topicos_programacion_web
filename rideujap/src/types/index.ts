// Modela un viaje publicado dentro de RideUjap
export interface Viaje {
  id: number;
  origen: string;
  destino: string;
  hora: string;
  cuposDisponibles: number;
}

// Modela al usuario de la plataforma (puede ser conductor y/o pasajero)
export interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  esConductor: boolean;
}
