import { Empleado } from "../types";
import { leerDatos, guardarDatos } from "./utilidades";

export function listarEmpleados(): Empleado[] {
    const datos = leerDatos();
    return datos.empleados;
}

export function buscarEmpleado(id: number): Empleado | undefined {
    return listarEmpleados().find(
        empleado => empleado.id === id
    );
}

export function agregarEmpleado(empleado: Empleado): void {
    const datos = leerDatos();

    datos.empleados.push(empleado);

    guardarDatos(datos);
}

export function actualizarEmpleado(
    id: number,
    empleadoActualizado: Empleado
): void {

    const datos = leerDatos();

    const indice = datos.empleados.findIndex(
        (e: Empleado) => e.id === id
    );

    if (indice !== -1) {

        datos.empleados[indice] = empleadoActualizado;

        guardarDatos(datos);
    }

}

export function eliminarEmpleado(id: number): void {

    const datos = leerDatos();

    datos.empleados = datos.empleados.filter(
        (e: Empleado) => e.id !== id
    );

    guardarDatos(datos);

}