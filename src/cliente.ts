import { Cliente } from "../types";
import { leerDatos, guardarDatos } from "./utilidades";

// Listar todos los clientes
export function listarClientes(): Cliente[] {
    const datos = leerDatos();
    return datos.clientes;
}

// Buscar cliente por ID
export function buscarCliente(id: number): Cliente | undefined {
    const datos = leerDatos();
    return datos.clientes.find((cliente: Cliente) => cliente.id === id);
}

// Agregar un nuevo cliente
export function agregarCliente(cliente: Cliente): void {
    const datos = leerDatos();

    const existe = datos.clientes.some(
        (c: Cliente) => c.id === cliente.id
    );

    if (existe) {
        console.log("Ya existe un cliente con ese ID.");
        return;
    }

    datos.clientes.push(cliente);
    guardarDatos(datos);

    console.log("Cliente agregado correctamente.");
}

// Actualizar un cliente
export function actualizarCliente(id: number, clienteActualizado: Cliente): void {
    const datos = leerDatos();

    const indice = datos.clientes.findIndex(
        (cliente: Cliente) => cliente.id === id
    );

    if (indice === -1) {
        console.log("Cliente no encontrado.");
        return;
    }

    datos.clientes[indice] = clienteActualizado;
    guardarDatos(datos);

    console.log("Cliente actualizado correctamente.");
}