"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listarPrendas = listarPrendas;
exports.buscarPrenda = buscarPrenda;
exports.agregarPrenda = agregarPrenda;
exports.actualizarPrenda = actualizarPrenda;
exports.eliminarPrenda = eliminarPrenda;
const utilidades_1 = require("./utilidades");
function listarPrendas() {
    const datos = (0, utilidades_1.leerDatos)();
    return datos.prendas;
}
function buscarPrenda(id) {
    const datos = (0, utilidades_1.leerDatos)();
    return datos.prendas.find((prenda) => prenda.id === id);
}
function agregarPrenda(prenda) {
    const datos = (0, utilidades_1.leerDatos)();
    datos.prendas.push(prenda);
    (0, utilidades_1.guardarDatos)(datos);
}
function actualizarPrenda(id, nuevaPrenda) {
    const datos = (0, utilidades_1.leerDatos)();
    const indice = datos.prendas.findIndex((prenda) => prenda.id === id);
    if (indice === -1) {
        return false;
    }
    datos.prendas[indice] = nuevaPrenda;
    (0, utilidades_1.guardarDatos)(datos);
    return true;
}
function eliminarPrenda(id) {
    const datos = (0, utilidades_1.leerDatos)();
    const indice = datos.prendas.findIndex((prenda) => prenda.id === id);
    if (indice === -1) {
        return false;
    }
    datos.prendas.splice(indice, 1);
    (0, utilidades_1.guardarDatos)(datos);
    return true;
}
