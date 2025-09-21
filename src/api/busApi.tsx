export interface Marca {
    id:number;
    nombre: string;
}

export interface Bus{
    id:number;
    numeroBus: number;
    placa: string;
    fechaCreacion: string;
    caracteristicas: string;
    activo: boolean;
    marca: Marca;
}
export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

const base_url ="http://localhost:8080/bus";

export async function getBuses(
  page: number = 0,
  size: number = 5
): Promise<PageResponse<Bus>> {
  const response = await fetch(`${base_url}?page=${page}&size=${size}`);
  if (!response.ok) throw new Error("Error al obtener buses");
  return response.json();
}

export async function getBusById(id: number): Promise<Bus> {
  const response = await fetch(`${base_url}/${id}`);
  if (!response.ok) throw new Error("Error al obtener bus");
  return response.json();
}