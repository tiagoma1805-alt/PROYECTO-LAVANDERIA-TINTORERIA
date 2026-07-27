"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listarServicios = listarServicios;
exports.buscarServicio = buscarServicio;
exports.agregarServicio = agregarServicio;
exports.actualizarServicio = actualizarServicio;
exports.eliminarServicio = eliminarServicio;
const utilidades_1 = require("./utilidades");
function listarServicios() {
    const datos = (0, utilidades_1.leerDatos)();
    return datos.servicios;
}
function buscarServicio(id) {
    return listarServicios().find(servicio => servicio.id === id);
}
function agregarServicio(servicio) {
    const datos = (0, utilidades_1.leerDatos)();
    datos.servicios.push(servicio);
    (0, utilidades_1.guardarDatos)(datos);
}
function actualizarServicio(id, servicioActualizado) {
    const datos = (0, utilidades_1.leerDatos)();
    const indice = datos.servicios.findIndex((s) => s.id === id);
    if (indice !== -1) {
        datos.servicios[indice] = servicioActualizado;
        (0, utilidades_1.guardarDatos)(datos);
    }
}
function eliminarServicio(id) {
    const datos = (0, utilidades_1.leerDatos)();
    datos.servicios = datos.servicios.filter((s) => s.id !== id);
    (0, utilidades_1.guardarDatos)(datos);
}
