import * as fs from "fs";
import * as path from "path";

const rutaArchivo = path.join(
    __dirname,
    "..",
    "data",
    "Lavanderia.json"
);

export function leerDatos() {

    const datos = fs.readFileSync(
        rutaArchivo,
        "utf-8"
    );

    return JSON.parse(datos);

}

export function guardarDatos(datos: any) {

    fs.writeFileSync(
        rutaArchivo,
        JSON.stringify(datos, null, 4),
        "utf-8"
    );

}