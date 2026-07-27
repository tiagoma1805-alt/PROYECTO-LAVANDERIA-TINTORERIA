export interface Cliente {

    id:number;
    nombre:string;
    telefono:string;
    correo:string;
    direccion:string;

}

export interface Prenda {
    id: number;
    clienteId: number;
    tipo: string;
    color: string;
    estado: string;
    observaciones: string;
}

export interface Servicio{

    id:number;
    nombre:string;
    descripcion:string;
    precio:number;

}

export interface Empleado{

    id:number;
    nombre:string;
    cargo:string;
    telefono:string;

}

export interface OrdenServicio{

    id:number;
    clienteId:number;
    prendaId:number;
    servicioId:number;
    empleadoId:number;
    fechaIngreso:string;
    fechaEntrega:string;
    estado:string;
    total:number;

}

export interface Pago{

    id:number;
    ordenId:number;
    metodo:string;
    valor:number;
    fecha:string;
}