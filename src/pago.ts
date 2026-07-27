import { Pago } from "../types";
import { leerDatos, guardarDatos } from "./utilidades";

export function listarPagos(): Pago[] {
    const datos = leerDatos();
    return datos.pagos;
}

export function buscarPago(id: number): Pago | undefined {
    return listarPagos().find(
        pago => pago.id === id
    );
}

export function agregarPago(pago: Pago): void {
    const datos = leerDatos();

    datos.pagos.push(pago);

    guardarDatos(datos);
}

export function actualizarPago(
    id: number,
    pagoActualizado: Pago
): void {

    const datos = leerDatos();

    const indice = datos.pagos.findIndex(
        (p: Pago) => p.id === id
    );

    if (indice !== -1) {

        datos.pagos[indice] = pagoActualizado;

        guardarDatos(datos);

    }

}

export function eliminarPago(id: number): void {

    const datos = leerDatos();

    datos.pagos = datos.pagos.filter(
        (p: Pago) => p.id !== id
    );

    guardarDatos(datos);

}