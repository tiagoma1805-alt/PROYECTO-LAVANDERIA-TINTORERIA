import { Prenda } from "../types";
import { leerDatos, guardarDatos } from "./utilidades";

export function listarPrendas(): Prenda[] {

    const datos = leerDatos();

    return datos.prendas;

}

export function buscarPrenda(id:number): Prenda | undefined{

    const datos = leerDatos();

    return datos.prendas.find((prenda:Prenda)=>prenda.id===id);

}

export function agregarPrenda(prenda:Prenda):void{

    const datos=leerDatos();

    datos.prendas.push(prenda);

    guardarDatos(datos);

}

export function actualizarPrenda(id:number,nuevaPrenda:Prenda):boolean{

    const datos=leerDatos();

    const indice=datos.prendas.findIndex((prenda:Prenda)=>prenda.id===id);

    if(indice===-1){

        return false;

    }

    datos.prendas[indice]=nuevaPrenda;

    guardarDatos(datos);

    return true;

}

export function eliminarPrenda(id:number):boolean{

    const datos=leerDatos();

    const indice=datos.prendas.findIndex((prenda:Prenda)=>prenda.id===id);

    if(indice===-1){

        return false;

    }

    datos.prendas.splice(indice,1);

    guardarDatos(datos);

    return true;

}