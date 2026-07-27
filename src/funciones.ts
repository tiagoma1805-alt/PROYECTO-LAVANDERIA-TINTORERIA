import { leerDatos } from "./utilidades";
import * as fs from "fs";
import * as path from "path";

export function totalClientes(): number {
    const datos = leerDatos();
    return datos.clientes.length;
}

export function totalPrendas(): number {
    const datos = leerDatos();
    return datos.prendas.length;
}

export function totalServicios(): number {
    const datos = leerDatos();
    return datos.servicios.length;
}

export function totalEmpleados(): number {
    const datos = leerDatos();
    return datos.empleados.length;
}

export function totalOrdenes(): number {
    const datos = leerDatos();
    return datos.ordenesServicio.length;
}

export function totalPagos(): number {
    const datos = leerDatos();
    return datos.pagos.length;
}

export function ingresosTotales(): number {

    const datos = leerDatos();

    return datos.pagos.reduce(
        (total: number, pago: any) => total + pago.valor,
        0
    );

}

export function ordenesPendientes(): number {

    const datos = leerDatos();

    return datos.ordenesServicio.filter(
        (orden: any) => orden.estado !== "Entregada"
    ).length;

}

export function ordenesEntregadas(): number {

    const datos = leerDatos();

    return datos.ordenesServicio.filter(
        (orden: any) => orden.estado === "Entregada"
    ).length;

}

export function generarReporte(): void {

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

    fs.writeFileSync(
        rutaReporte,
        JSON.stringify(reporte, null, 4),
        "utf-8"
    );

    console.log("\n=========================================");
    console.log("REPORTE GENERADO CORRECTAMENTE");
    console.log("Archivo: output/report.json");
    console.log("=========================================");

}