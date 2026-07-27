"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listarPagos = listarPagos;
exports.buscarPago = buscarPago;
exports.agregarPago = agregarPago;
exports.actualizarPago = actualizarPago;
exports.eliminarPago = eliminarPago;
const utilidades_1 = require("./utilidades");
function listarPagos() {
    const datos = (0, utilidades_1.leerDatos)();
    return datos.pagos;
}
function buscarPago(id) {
    return listarPagos().find(pago => pago.id === id);
}
function agregarPago(pago) {
    const datos = (0, utilidades_1.leerDatos)();
    datos.pagos.push(pago);
    (0, utilidades_1.guardarDatos)(datos);
}
function actualizarPago(id, pagoActualizado) {
    const datos = (0, utilidades_1.leerDatos)();
    const indice = datos.pagos.findIndex((p) => p.id === id);
    if (indice !== -1) {
        datos.pagos[indice] = pagoActualizado;
        (0, utilidades_1.guardarDatos)(datos);
    }
}
function eliminarPago(id) {
    const datos = (0, utilidades_1.leerDatos)();
    datos.pagos = datos.pagos.filter((p) => p.id !== id);
    (0, utilidades_1.guardarDatos)(datos);
}
