"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listarClientes = listarClientes;
exports.buscarCliente = buscarCliente;
exports.agregarCliente = agregarCliente;
exports.actualizarCliente = actualizarCliente;
const utilidades_1 = require("./utilidades");
// Listar todos los clientes
function listarClientes() {
    const datos = (0, utilidades_1.leerDatos)();
    return datos.clientes;
}
// Buscar cliente por ID
function buscarCliente(id) {
    const datos = (0, utilidades_1.leerDatos)();
    return datos.clientes.find((cliente) => cliente.id === id);
}
// Agregar un nuevo cliente
function agregarCliente(cliente) {
    const datos = (0, utilidades_1.leerDatos)();
    const existe = datos.clientes.some((c) => c.id === cliente.id);
    if (existe) {
        console.log("Ya existe un cliente con ese ID.");
        return;
    }
    datos.clientes.push(cliente);
    (0, utilidades_1.guardarDatos)(datos);
    console.log("Cliente agregado correctamente.");
}
// Actualizar un cliente
function actualizarCliente(id, clienteActualizado) {
    const datos = (0, utilidades_1.leerDatos)();
    const indice = datos.clientes.findIndex((cliente) => cliente.id === id);
    if (indice === -1) {
        console.log("Cliente no encontrado.");
        return;
    }
    datos.clientes[indice] = clienteActualizado;
    (0, utilidades_1.guardarDatos)(datos);
    console.log("Cliente actualizado correctamente.");
}
