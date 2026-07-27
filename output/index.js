"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cliente_1 = require("./src/cliente");
const prenda_1 = require("./src/prenda");
const servicio_1 = require("./src/servicio");
const empleado_1 = require("./src/empleado");
const ordenServicio_1 = require("./src/ordenServicio");
const pago_1 = require("./src/pago");
const funciones_1 = require("./src/funciones");
console.clear();
console.log("==============================================");
console.log(" SISTEMA DE GESTIÓN LAVANDERÍA / TINTORERÍA");
console.log("==============================================");
//=====================================================
// CLIENTES
//=====================================================
console.log("\n====================================================");
console.log("                CRUD DE CLIENTES");
console.log("====================================================");
//=====================================================
// LISTAR CLIENTES
//=====================================================
console.log("\n====================================================");
console.log("LISTAR CLIENTES");
console.log("====================================================");
console.log((0, cliente_1.listarClientes)());
//=====================================================
// BUSCAR CLIENTE
//=====================================================
console.log("\n====================================================");
console.log("BUSCAR CLIENTE ID 5");
console.log("====================================================");
console.log((0, cliente_1.buscarCliente)(5));
//=====================================================
// ACTUALIZAR CLIENTES
//=====================================================
console.log("\n====================================================");
console.log("ACTUALIZANDO CLIENTES");
console.log("====================================================");
(0, cliente_1.actualizarCliente)(1, {
    id: 1,
    nombre: "Carlos Gómez",
    telefono: "3109991111",
    correo: "carlos.gomez@hotmail.com",
    direccion: "Calle 25 #18-40, Bogotá"
});
(0, cliente_1.actualizarCliente)(2, {
    id: 2,
    nombre: "Laura Martínez",
    telefono: "3208882222",
    correo: "laura.martinez@hotmail.com",
    direccion: "Carrera 20 #15-30, Medellín"
});
(0, cliente_1.actualizarCliente)(3, {
    id: 3,
    nombre: "Pedro Ramírez",
    telefono: "3017773333",
    correo: "pedro.ramirez@hotmail.com",
    direccion: "Calle 85 #15-22, Cali"
});
(0, cliente_1.actualizarCliente)(4, {
    id: 4,
    nombre: "María Torres",
    telefono: "3156664444",
    correo: "maria.torres@hotmail.com",
    direccion: "Carrera 50 #30-12, Barranquilla"
});
(0, cliente_1.actualizarCliente)(5, {
    id: 5,
    nombre: "Andrés López",
    telefono: "3185555555",
    correo: "andres.lopez@hotmail.com",
    direccion: "Calle 18 #40-15, Bucaramanga"
});
(0, cliente_1.actualizarCliente)(6, {
    id: 6,
    nombre: "Sofía Hernández",
    telefono: "3114446666",
    correo: "sofia.hernandez@hotmail.com",
    direccion: "Carrera 10 #20-35, Pereira"
});
(0, cliente_1.actualizarCliente)(7, {
    id: 7,
    nombre: "Julián Castro",
    telefono: "3193337777",
    correo: "julian.castro@hotmail.com",
    direccion: "Calle 42 #30-25, Manizales"
});
(0, cliente_1.actualizarCliente)(8, {
    id: 8,
    nombre: "Valentina Rojas",
    telefono: "3002228888",
    correo: "valentina.rojas@hotmail.com",
    direccion: "Carrera 65 #25-50, Cartagena"
});
console.log("\n====================================================");
console.log("FIN DEL CRUD DE CLIENTES");
console.log("====================================================");
//=====================================================
// PRENDAS
//=====================================================
console.log("\n====================================================");
console.log("                CRUD DE PRENDAS");
console.log("====================================================");
//=====================================================
// LISTAR PRENDAS
//=====================================================
console.log("\n====================================================");
console.log("LISTAR PRENDAS");
console.log("====================================================");
console.log((0, prenda_1.listarPrendas)());
//=====================================================
// BUSCAR PRENDA
//=====================================================
console.log("\n====================================================");
console.log("BUSCAR PRENDA ID 5");
console.log("====================================================");
console.log((0, prenda_1.buscarPrenda)(5));
//=====================================================
// ACTUALIZAR PRENDAS
//=====================================================
console.log("\n====================================================");
console.log("ACTUALIZANDO PRENDAS");
console.log("====================================================");
(0, prenda_1.actualizarPrenda)(1, {
    id: 1,
    clienteId: 1,
    tipo: "Camisa",
    color: "Blanca",
    estado: "Lista para entregar",
    observaciones: "Lavada y planchada"
});
(0, prenda_1.actualizarPrenda)(2, {
    id: 2,
    clienteId: 2,
    tipo: "Pantalón",
    color: "Negro",
    estado: "Lista para entregar",
    observaciones: "Planchado finalizado"
});
(0, prenda_1.actualizarPrenda)(3, {
    id: 3,
    clienteId: 3,
    tipo: "Chaqueta",
    color: "Azul",
    estado: "En secado",
    observaciones: "Limpieza en seco completada"
});
(0, prenda_1.actualizarPrenda)(4, {
    id: 4,
    clienteId: 4,
    tipo: "Vestido",
    color: "Rojo",
    estado: "Entregada",
    observaciones: "Cliente satisfecho"
});
(0, prenda_1.actualizarPrenda)(5, {
    id: 5,
    clienteId: 5,
    tipo: "Saco",
    color: "Gris",
    estado: "Lavado completado",
    observaciones: "Pendiente de planchado"
});
(0, prenda_1.actualizarPrenda)(6, {
    id: 6,
    clienteId: 6,
    tipo: "Falda",
    color: "Negra",
    estado: "Lista para entregar",
    observaciones: "Planchado terminado"
});
(0, prenda_1.actualizarPrenda)(7, {
    id: 7,
    clienteId: 7,
    tipo: "Cobija",
    color: "Blanca",
    estado: "Secándose",
    observaciones: "Lavado industrial finalizado"
});
(0, prenda_1.actualizarPrenda)(8, {
    id: 8,
    clienteId: 8,
    tipo: "Cortina",
    color: "Beige",
    estado: "En planchado",
    observaciones: "Lista para entregar hoy"
});
console.log("\n====================================================");
console.log("FIN DEL CRUD DE PRENDAS");
console.log("====================================================");
//=====================================================
// SERVICIOS
//=====================================================
console.log("\n====================================================");
console.log("                CRUD DE SERVICIOS");
console.log("====================================================");
//=====================================================
// LISTAR SERVICIOS
//=====================================================
console.log("\n====================================================");
console.log("LISTAR SERVICIOS");
console.log("====================================================");
console.log((0, servicio_1.listarServicios)());
//=====================================================
// BUSCAR SERVICIO
//=====================================================
console.log("\n====================================================");
console.log("BUSCAR SERVICIO ID 5");
console.log("====================================================");
console.log((0, servicio_1.buscarServicio)(5));
//=====================================================
// ACTUALIZAR SERVICIOS
//=====================================================
console.log("\n====================================================");
console.log("ACTUALIZANDO SERVICIOS");
console.log("====================================================");
(0, servicio_1.actualizarServicio)(1, {
    id: 1,
    nombre: "Lavado Básico",
    descripcion: "Lavado estándar con detergente, suavizante y secado.",
    precio: 13000
});
(0, servicio_1.actualizarServicio)(2, {
    id: 2,
    nombre: "Lavado Premium",
    descripcion: "Lavado premium con productos ecológicos y aroma especial.",
    precio: 19000
});
(0, servicio_1.actualizarServicio)(3, {
    id: 3,
    nombre: "Tintorería",
    descripcion: "Limpieza en seco especializada para prendas delicadas.",
    precio: 26000
});
(0, servicio_1.actualizarServicio)(4, {
    id: 4,
    nombre: "Planchado",
    descripcion: "Planchado profesional con acabado de alta calidad.",
    precio: 9000
});
(0, servicio_1.actualizarServicio)(5, {
    id: 5,
    nombre: "Lavado de Cobijas",
    descripcion: "Lavado industrial con secado completo.",
    precio: 32000
});
(0, servicio_1.actualizarServicio)(6, {
    id: 6,
    nombre: "Lavado de Cortinas",
    descripcion: "Lavado y desinfección especializada para cortinas.",
    precio: 29000
});
(0, servicio_1.actualizarServicio)(7, {
    id: 7,
    nombre: "Desmanchado Especial",
    descripcion: "Eliminación de manchas difíciles con productos especializados.",
    precio: 16000
});
(0, servicio_1.actualizarServicio)(8, {
    id: 8,
    nombre: "Impermeabilización",
    descripcion: "Protección avanzada contra líquidos y humedad.",
    precio: 23000
});
console.log("\n====================================================");
console.log("FIN DEL CRUD DE SERVICIOS");
console.log("====================================================");
//=====================================================
// EMPLEADOS
//=====================================================
console.log("\n====================================================");
console.log("                CRUD DE EMPLEADOS");
console.log("====================================================");
//=====================================================
// LISTAR EMPLEADOS
//=====================================================
console.log("\n====================================================");
console.log("LISTAR EMPLEADOS");
console.log("====================================================");
console.log((0, empleado_1.listarEmpleados)());
//=====================================================
// BUSCAR EMPLEADO
//=====================================================
console.log("\n====================================================");
console.log("BUSCAR EMPLEADO ID 5");
console.log("====================================================");
console.log((0, empleado_1.buscarEmpleado)(5));
//=====================================================
// ACTUALIZAR EMPLEADOS
//=====================================================
console.log("\n====================================================");
console.log("ACTUALIZANDO EMPLEADOS");
console.log("====================================================");
(0, empleado_1.actualizarEmpleado)(1, {
    id: 1,
    nombre: "Juan Pérez",
    cargo: "Gerente General",
    telefono: "3109991111"
});
(0, empleado_1.actualizarEmpleado)(2, {
    id: 2,
    nombre: "Ana Rodríguez",
    cargo: "Jefe de Recepción",
    telefono: "3208882222"
});
(0, empleado_1.actualizarEmpleado)(3, {
    id: 3,
    nombre: "Luis Hernández",
    cargo: "Supervisor de Lavado",
    telefono: "3017773333"
});
(0, empleado_1.actualizarEmpleado)(4, {
    id: 4,
    nombre: "Diana Martínez",
    cargo: "Jefe de Tintorería",
    telefono: "3156664444"
});
(0, empleado_1.actualizarEmpleado)(5, {
    id: 5,
    nombre: "Miguel Castro",
    cargo: "Supervisor de Planchado",
    telefono: "3185555555"
});
(0, empleado_1.actualizarEmpleado)(6, {
    id: 6,
    nombre: "Paula Gómez",
    cargo: "Coordinadora General",
    telefono: "3114446666"
});
(0, empleado_1.actualizarEmpleado)(7, {
    id: 7,
    nombre: "Jorge Ramírez",
    cargo: "Coordinador de Domicilios",
    telefono: "3193337777"
});
(0, empleado_1.actualizarEmpleado)(8, {
    id: 8,
    nombre: "Camila Torres",
    cargo: "Jefe de Caja",
    telefono: "3002228888"
});
console.log("\n====================================================");
console.log("FIN DEL CRUD DE EMPLEADOS");
console.log("====================================================");
//=====================================================
// ORDENES DE SERVICIO
//=====================================================
console.log("\n====================================================");
console.log("            CRUD DE ORDENES DE SERVICIO");
console.log("====================================================");
//=====================================================
// LISTAR ORDENES DE SERVICIO
//=====================================================
console.log("\n====================================================");
console.log("LISTAR ORDENES DE SERVICIO");
console.log("====================================================");
console.log((0, ordenServicio_1.listarOrdenes)());
//=====================================================
// BUSCAR ORDEN DE SERVICIO
//=====================================================
console.log("\n====================================================");
console.log("BUSCAR ORDEN DE SERVICIO ID 5");
console.log("====================================================");
console.log((0, ordenServicio_1.buscarOrden)(5));
//=====================================================
// ACTUALIZAR ORDENES DE SERVICIO
//=====================================================
console.log("\n====================================================");
console.log("ACTUALIZANDO ORDENES DE SERVICIO");
console.log("====================================================");
(0, ordenServicio_1.actualizarOrden)(1, {
    id: 1,
    clienteId: 1,
    prendaId: 1,
    servicioId: 1,
    empleadoId: 1,
    fechaIngreso: "2026-07-20",
    fechaEntrega: "2026-07-22",
    estado: "Entregada",
    total: 13000
});
(0, ordenServicio_1.actualizarOrden)(2, {
    id: 2,
    clienteId: 2,
    prendaId: 2,
    servicioId: 2,
    empleadoId: 2,
    fechaIngreso: "2026-07-21",
    fechaEntrega: "2026-07-23",
    estado: "Entregada",
    total: 19000
});
(0, ordenServicio_1.actualizarOrden)(3, {
    id: 3,
    clienteId: 3,
    prendaId: 3,
    servicioId: 3,
    empleadoId: 3,
    fechaIngreso: "2026-07-22",
    fechaEntrega: "2026-07-24",
    estado: "En proceso",
    total: 26000
});
(0, ordenServicio_1.actualizarOrden)(4, {
    id: 4,
    clienteId: 4,
    prendaId: 4,
    servicioId: 4,
    empleadoId: 4,
    fechaIngreso: "2026-07-22",
    fechaEntrega: "2026-07-23",
    estado: "Entregada",
    total: 9000
});
(0, ordenServicio_1.actualizarOrden)(5, {
    id: 5,
    clienteId: 5,
    prendaId: 5,
    servicioId: 5,
    empleadoId: 5,
    fechaIngreso: "2026-07-23",
    fechaEntrega: "2026-07-26",
    estado: "Lista para entregar",
    total: 32000
});
(0, ordenServicio_1.actualizarOrden)(6, {
    id: 6,
    clienteId: 6,
    prendaId: 6,
    servicioId: 6,
    empleadoId: 6,
    fechaIngreso: "2026-07-23",
    fechaEntrega: "2026-07-26",
    estado: "En planchado",
    total: 29000
});
(0, ordenServicio_1.actualizarOrden)(7, {
    id: 7,
    clienteId: 7,
    prendaId: 7,
    servicioId: 7,
    empleadoId: 7,
    fechaIngreso: "2026-07-24",
    fechaEntrega: "2026-07-27",
    estado: "En lavado",
    total: 16000
});
(0, ordenServicio_1.actualizarOrden)(8, {
    id: 8,
    clienteId: 8,
    prendaId: 8,
    servicioId: 8,
    empleadoId: 8,
    fechaIngreso: "2026-07-24",
    fechaEntrega: "2026-07-28",
    estado: "En proceso",
    total: 23000
});
console.log("\n====================================================");
console.log("FIN DEL CRUD DE ORDENES DE SERVICIO");
console.log("====================================================");
//=====================================================
// PAGOS
//=====================================================
console.log("\n====================================================");
console.log("                CRUD DE PAGOS");
console.log("====================================================");
//=====================================================
// LISTAR PAGOS
//=====================================================
console.log("\n====================================================");
console.log("LISTAR PAGOS");
console.log("====================================================");
console.log((0, pago_1.listarPagos)());
//=====================================================
// BUSCAR PAGO
//=====================================================
console.log("\n====================================================");
console.log("BUSCAR PAGO ID 5");
console.log("====================================================");
console.log((0, pago_1.buscarPago)(5));
//=====================================================
// ACTUALIZAR PAGOS
//=====================================================
console.log("\n====================================================");
console.log("ACTUALIZANDO PAGOS");
console.log("====================================================");
(0, pago_1.actualizarPago)(1, {
    id: 1,
    ordenId: 1,
    metodo: "Efectivo",
    valor: 13000,
    fecha: "2026-07-22"
});
(0, pago_1.actualizarPago)(2, {
    id: 2,
    ordenId: 2,
    metodo: "Tarjeta Débito",
    valor: 19000,
    fecha: "2026-07-23"
});
(0, pago_1.actualizarPago)(3, {
    id: 3,
    ordenId: 3,
    metodo: "Tarjeta Crédito",
    valor: 26000,
    fecha: "2026-07-24"
});
(0, pago_1.actualizarPago)(4, {
    id: 4,
    ordenId: 4,
    metodo: "Nequi",
    valor: 9000,
    fecha: "2026-07-23"
});
(0, pago_1.actualizarPago)(5, {
    id: 5,
    ordenId: 5,
    metodo: "Daviplata",
    valor: 32000,
    fecha: "2026-07-26"
});
(0, pago_1.actualizarPago)(6, {
    id: 6,
    ordenId: 6,
    metodo: "Transferencia Bancaria",
    valor: 29000,
    fecha: "2026-07-26"
});
(0, pago_1.actualizarPago)(7, {
    id: 7,
    ordenId: 7,
    metodo: "Efectivo",
    valor: 16000,
    fecha: "2026-07-27"
});
(0, pago_1.actualizarPago)(8, {
    id: 8,
    ordenId: 8,
    metodo: "Nequi",
    valor: 23000,
    fecha: "2026-07-28"
});
console.log("\n====================================================");
console.log("FIN DEL CRUD DE PAGOS");
console.log("====================================================");
// ======================================================
// REPORTES
// ======================================================
console.log("\n=========================================");
console.log("REPORTES DEL SISTEMA");
console.log("=========================================");
console.log("Total Clientes:", (0, funciones_1.totalClientes)());
console.log("Total Prendas:", (0, funciones_1.totalPrendas)());
console.log("Total Servicios:", (0, funciones_1.totalServicios)());
console.log("Total Empleados:", (0, funciones_1.totalEmpleados)());
console.log("Total Órdenes:", (0, funciones_1.totalOrdenes)());
console.log("Total Pagos:", (0, funciones_1.totalPagos)());
console.log("Órdenes Pendientes:", (0, funciones_1.ordenesPendientes)());
console.log("Órdenes Entregadas:", (0, funciones_1.ordenesEntregadas)());
console.log("Ingresos Totales: $" + (0, funciones_1.ingresosTotales)());
(0, funciones_1.generarReporte)();
