import { OrdenServicio } from "../types";
import { leerDatos, guardarDatos } from "./utilidades";

//=====================================================
// LISTAR ORDENES
//=====================================================

export function listarOrdenes(): OrdenServicio[] {
    const datos = leerDatos();
    return datos.ordenesServicio;
}

//=====================================================
// BUSCAR ORDEN
//=====================================================

export function buscarOrden(id: number): OrdenServicio | undefined {
    return listarOrdenes().find(
        orden => orden.id === id
    );
}

//=====================================================
// AGREGAR ORDEN
//=====================================================

export function agregarOrden(orden: OrdenServicio): void {

    const datos = leerDatos();

    datos.ordenesServicio.push(orden);

    guardarDatos(datos);

}

//=====================================================
// ACTUALIZAR ORDEN
//=====================================================

export function actualizarOrden(
    id: number,
    ordenActualizada: OrdenServicio
): void {

    const datos = leerDatos();

    const indice = datos.ordenesServicio.findIndex(
        (orden: OrdenServicio) => orden.id === id
    );

    if (indice !== -1) {

        datos.ordenesServicio[indice] = ordenActualizada;

        guardarDatos(datos);

    } else {

        console.log("Orden de servicio no encontrada.");

    }

}