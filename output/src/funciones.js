"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.totalClientes = totalClientes;
exports.totalPrendas = totalPrendas;
exports.totalServicios = totalServicios;
exports.totalEmpleados = totalEmpleados;
exports.totalOrdenes = totalOrdenes;
exports.totalPagos = totalPagos;
exports.ingresosTotales = ingresosTotales;
exports.ordenesPendientes = ordenesPendientes;
exports.ordenesEntregadas = ordenesEntregadas;
exports.generarReporte = generarReporte;
const utilidades_1 = require("./utilidades");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
function totalClientes() {
    const datos = (0, utilidades_1.leerDatos)();
    return datos.clientes.length;
}
function totalPrendas() {
    const datos = (0, utilidades_1.leerDatos)();
    return datos.prendas.length;
}
function totalServicios() {
    const datos = (0, utilidades_1.leerDatos)();
    return datos.servicios.length;
}
function totalEmpleados() {
    const datos = (0, utilidades_1.leerDatos)();
    return datos.empleados.length;
}
function totalOrdenes() {
    const datos = (0, utilidades_1.leerDatos)();
    return datos.ordenesServicio.length;
}
function totalPagos() {
    const datos = (0, utilidades_1.leerDatos)();
    return datos.pagos.length;
}
function ingresosTotales() {
    const datos = (0, utilidades_1.leerDatos)();
    return datos.pagos.reduce((total, pago) => total + pago.valor, 0);
}
function ordenesPendientes() {
    const datos = (0, utilidades_1.leerDatos)();
    return datos.ordenesServicio.filter((orden) => orden.estado !== "Entregada").length;
}
function ordenesEntregadas() {
    const datos = (0, utilidades_1.leerDatos)();
    return datos.ordenesServicio.filter((orden) => orden.estado === "Entregada").length;
}
function generarReporte() {
    const reporte = {
        totalClientes: totalClientes(),
        totalPrendas: totalPrendas(),
        totalServicios: totalServicios(),
        totalEmpleados: totalEmpleados(),
        totalOrdenes: totalOrdenes(),
        totalPagos: totalPagos(),
        ordenesPendientes: ordenesPendientes(),
        ordenesEntregadas: ordenesEntregadas(),
        ingresosTotales: ingresosTotales()
    };
    const carpetaSalida = path.join(__dirname, "..", "output");
    if (!fs.existsSync(carpetaSalida)) {
        fs.mkdirSync(carpetaSalida);
    }
    const rutaReporte = path.join(carpetaSalida, "report.json");
    fs.writeFileSync(rutaReporte, JSON.stringify(reporte, null, 4), "utf-8");
    console.log("\n=========================================");
    console.log("REPORTE GENERADO CORRECTAMENTE");
    console.log("Archivo: output/report.json");
    console.log("=========================================");
}
