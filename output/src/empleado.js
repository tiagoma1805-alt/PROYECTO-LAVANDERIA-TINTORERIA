"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listarEmpleados = listarEmpleados;
exports.buscarEmpleado = buscarEmpleado;
exports.agregarEmpleado = agregarEmpleado;
exports.actualizarEmpleado = actualizarEmpleado;
exports.eliminarEmpleado = eliminarEmpleado;
const utilidades_1 = require("./utilidades");
function listarEmpleados() {
    const datos = (0, utilidades_1.leerDatos)();
    return datos.empleados;
}
function buscarEmpleado(id) {
    return listarEmpleados().find(empleado => empleado.id === id);
}
function agregarEmpleado(empleado) {
    const datos = (0, utilidades_1.leerDatos)();
    datos.empleados.push(empleado);
    (0, utilidades_1.guardarDatos)(datos);
}
function actualizarEmpleado(id, empleadoActualizado) {
    const datos = (0, utilidades_1.leerDatos)();
    const indice = datos.empleados.findIndex((e) => e.id === id);
    if (indice !== -1) {
        datos.empleados[indice] = empleadoActualizado;
        (0, utilidades_1.guardarDatos)(datos);
    }
}
function eliminarEmpleado(id) {
    const datos = (0, utilidades_1.leerDatos)();
    datos.empleados = datos.empleados.filter((e) => e.id !== id);
    (0, utilidades_1.guardarDatos)(datos);
}
