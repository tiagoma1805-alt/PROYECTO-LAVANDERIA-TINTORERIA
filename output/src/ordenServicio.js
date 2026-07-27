"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listarOrdenes = listarOrdenes;
exports.buscarOrden = buscarOrden;
exports.agregarOrden = agregarOrden;
exports.actualizarOrden = actualizarOrden;
const utilidades_1 = require("./utilidades");
//=====================================================
// LISTAR ORDENES
//=====================================================
function listarOrdenes() {
    const datos = (0, utilidades_1.leerDatos)();
    return datos.ordenesServicio;
}
//=====================================================
// BUSCAR ORDEN
//=====================================================
function buscarOrden(id) {
    return listarOrdenes().find(orden => orden.id === id);
}
//=====================================================
// AGREGAR ORDEN
//=====================================================
function agregarOrden(orden) {
    const datos = (0, utilidades_1.leerDatos)();
    datos.ordenesServicio.push(orden);
    (0, utilidades_1.guardarDatos)(datos);
}
//=====================================================
// ACTUALIZAR ORDEN
//=====================================================
function actualizarOrden(id, ordenActualizada) {
    const datos = (0, utilidades_1.leerDatos)();
    const indice = datos.ordenesServicio.findIndex((orden) => orden.id === id);
    if (indice !== -1) {
        datos.ordenesServicio[indice] = ordenActualizada;
        (0, utilidades_1.guardarDatos)(datos);
    }
    else {
        console.log("Orden de servicio no encontrada.");
    }
}
