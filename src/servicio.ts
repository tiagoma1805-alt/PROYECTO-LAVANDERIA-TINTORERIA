import { Servicio } from "../types";
import { leerDatos, guardarDatos } from "./utilidades";

export function listarServicios(): Servicio[] {
    const datos = leerDatos();
    return datos.servicios;
}

export function buscarServicio(id: number): Servicio | undefined {
    return listarServicios().find(servicio => servicio.id === id);
}

export function agregarServicio(servicio: Servicio): void {
    const datos = leerDatos();
    datos.servicios.push(servicio);
    guardarDatos(datos);
}

export function actualizarServicio(id: number, servicioActualizado: Servicio): void {
    const datos = leerDatos();

    const indice = datos.servicios.findIndex((s: Servicio) => s.id === id);

    if (indice !== -1) {
        datos.servicios[indice] = servicioActualizado;
        guardarDatos(datos);
    }
}

export function eliminarServicio(id: number): void {
    const datos = leerDatos();

    datos.servicios = datos.servicios.filter(
        (s: Servicio) => s.id !== id
    );

    guardarDatos(datos);
}