import { UsuarioService } from "../services/UsuarioService";
import { ProductoService } from "../services/ProductoService";
import { PedidoService } from "../services/PedidoService";
import { rl } from "../utils/Readline";
import { Rol } from "../models/Rol";
import { Estado } from "../models/Estado";

const usuarioService = new UsuarioService();
const productoService = new ProductoService();
const pedidoService = new PedidoService();

export async function menuPrincipal() {
    let opcion = 0;
    do {

        console.log("\nMenu Principal");

        console.log("1. Módulo de Usuarios");
        console.log("2. Módulo de Productos");
        console.log("3. Módulo de Pedidos");
        console.log("4. Cerrar Sesión");
        opcion = Number(await rl.question("Seleccione una opción: "));

        switch (opcion) {
            case 1:
                await moduloUsuarios();
                break;
            case 2:
                await moduloProductos();
                break;
            case 3:
                await moduloPedidos();
                break;
            case 4:
                console.log("Cerrando sesión, espere un momento...\n");
                return;
            default:
                console.log("Opcion inválida, por favor intente de nuevo.");
        }
    } while (opcion !== 4);
}

async function moduloUsuarios() {
    let op = 0;
    do {
        console.log("\nMenu de Usuarios");
        console.log("1. Listar usuarios");
        console.log("2. Agregar usuario");
        console.log("3. Buscar usuario");
        console.log("4. Actualizar usuario");
        console.log("5. Eliminar usuario");
        console.log("6. Volver");
        op = Number(await rl.question("Seleccione una opción: "));

        switch (op) {
            case 1:
                console.table(await usuarioService.listar());
                break;
            case 2:
                try {
                    const id = await rl.question("Id: ");
                    const nombre = await rl.question("Nombre: ");
                    const apellido = await rl.question("Apellido: ");
                    const edad = Number(await rl.question("Edad: "));
                    const correo = await rl.question("Correo: ");
                    const password = await rl.question("Contraseña: ");
                    const rolTexto = await rl.question("Rol (ADMIN/USUARIO): ");
                    const estadoTexto = await rl.question("Estado (ACTIVO/INACTIVO/SUSPENDIDO): ");

                    await usuarioService.agregar({
                        id, nombre, apellido, edad, correo, password,
                        rol: rolTexto.toUpperCase() as Rol,
                        estado: estadoTexto.toUpperCase() as Estado
                    });
                } catch (e: any) {
                    console.log(`Hubo un error: ${e.message}`);
                }
                break;
            case 3:
                const idB = await rl.question("Ingrese id del usuario a buscar: ");
                const u = await usuarioService.buscar(idB);
                u ? console.table([u]) : console.log("Usuario no encontrado.");
                break;
            case 4:
                try {
                    const idA = await rl.question("Ingrese id del usuario a actualizar: ");
                    const existente = await usuarioService.buscar(idA);
                    if (!existente) { console.log("No existe."); break; }

                    const nombre = await rl.question(`Nombre (${existente.nombre}): `) || existente.nombre;
                    const apellido = await rl.question(`Apellido (${existente.apellido}): `) || existente.apellido;
                    const edad = Number(await rl.question(`Edad (${existente.edad}): `)) || existente.edad;
                    const correo = await rl.question(`Correo (${existente.correo}): `) || existente.correo;
                    const password = await rl.question(`Contraseña: `) || existente.password;

                    await usuarioService.actualizar({ ...existente, nombre, apellido, edad, correo, password });
                } catch (e: any) { console.log(`Hubo un error: ${e.message}`); }
                break;
            case 5:
                const idE = await rl.question("Ingrese id a eliminar: ");
                await usuarioService.eliminar(idE);
                break;
        }
    } while (op !== 6);
}


async function moduloProductos() {
    let op = 0;
    do {
        console.log("\nMenu de Productos");
        console.log("1. Listar Productos");
        console.log("2. Agregar Producto");
        console.log("3. Buscar Producto");
        console.log("4. Actualizar Producto");
        console.log("5. Eliminar Producto");
        console.log("6. Volver");
        op = Number(await rl.question("Seleccione una opción: "));

        switch (op) {
            case 1:
                console.table(await productoService.listar());
                break;
            case 2:
                try {
                    const id = await rl.question("Id Producto: ");
                    const nombre = await rl.question("Nombre: ");
                    const precio = Number(await rl.question("Precio: "));
                    const stock = Number(await rl.question("Stock: "));

                    await productoService.agregar({ id, nombre, precio, stock });
                } catch (e: any) {
                    console.log(`\nHubo un error: ${e.message}`);
                }
                break;
            case 3:
                const idB = await rl.question("Id del producto: ");
                const p = await productoService.buscar(idB);
                p ? console.table([p]) : console.log("No encontrado.");
                break;
            case 4:
                try {
                    const id = await rl.question("Id del Producto a actualizar: ");
                    const existe = await productoService.buscar(id);

                    if (!existe) {
                        console.log("El producto no existe.");
                        break;
                    }

                    console.log(`Producto encontrado: ${existe.nombre} (Precio: ${existe.precio}, Stock: ${existe.stock})`);
                    const nombre = await rl.question("Nuevo Nombre (o Enter para mantener): ") || existe.nombre;

                    const precioInput = await rl.question("Nuevo Precio (o Enter para mantener): ");
                    const precio = precioInput ? Number(precioInput) : existe.precio;

                    const stockInput = await rl.question("Nuevo Stock (o Enter para mantener): ");
                    const stock = stockInput ? Number(stockInput) : existe.stock;

                    await productoService.actualizar({ id, nombre, precio, stock });
                } catch (e: any) {
                    console.log(`\nHubo un error: ${e.message}`);
                }
                break;
            case 5:
                const idE = await rl.question("Id a eliminar: ");
                await productoService.eliminar(idE);
                break;
        }
    } while (op !== 6);
}

async function moduloPedidos() {
    let op = 0;
    do {
        console.log("\nMenu de Pedidos");
        console.log("1. Listar Pedidos");
        console.log("2. Crear Pedidos");
        console.log("3. Eliminar Pedido");
        console.log("4. Actualizar Pedido");
        console.log("5. Buscar Pedido");
        console.log("6. Volver");
        op = Number(await rl.question("Seleccione una opción: "));

        switch (op) {
            case 1:
                console.table(await pedidoService.listar());
                break;
            case 2:
                try {
                    const id = await rl.question("Id del Pedido: ");
                    const usuarioId = await rl.question("Id del Usuario comprador: ");
                    const productoId = await rl.question("Id del Producto a comprar: ");
                    const cantidad = Number(await rl.question("Cantidad: "));

                    const prodInfo = await productoService.buscar(productoId);
                    if (!prodInfo) {
                        console.log("El producto no existe. Pedido cancelado.");
                        break;
                    }

                    if (isNaN(cantidad) || cantidad <= 0) {
                        console.log("La cantidad debe ser un número positivo.");
                        break;
                    }

                    const total = prodInfo.precio * cantidad;
                    await pedidoService.agregar({
                        id, usuarioId, total,
                        productos: [{ productoId, cantidad }],
                        fecha: new Date().toLocaleDateString()
                    });
                } catch (e: any) {
                    console.log(`Hubo un error: ${e.message}`);
                }
                break;
            case 3:
                try {
                    const idE = await rl.question("Id del pedido a cancelar: ");
                    await pedidoService.eliminar(idE);
                } catch (e: any) {
                    console.log(`Error: ${e.message}`);
                }
                break;
            case 4:
                try {
                    const idAct = await rl.question("Id del Pedido a modificar: ");
                    const pedidos = await pedidoService.listar();
                    const existePedido = pedidos.find(p => p.id === idAct);

                    if (!existePedido) {
                        console.log("El pedido no existe.");
                        break;
                    }

                    const primerProducto = existePedido.productos[0];
                    console.log(`Pedido encontrado. Cantidad actual: ${primerProducto.cantidad}`);

                    const nuevaCantidadInput = await rl.question("Nueva Cantidad (o Enter para mantener): ");
                    const nuevaCantidad = nuevaCantidadInput ? Number(nuevaCantidadInput) : primerProducto.cantidad;

                    if (isNaN(nuevaCantidad) || nuevaCantidad <= 0) {
                        console.log("La cantidad debe ser un número positivo.");
                        break;
                    }
                    const prodDatos = await productoService.buscar(primerProducto.productoId);
                    if (!prodDatos) {
                        console.log("Hubo un error al recuperar los datos del producto.");
                        break;
                    }

                    const nuevoTotal = prodDatos.precio * nuevaCantidad;

                    await pedidoService.actualizar({
                        ...existePedido,
                        total: nuevoTotal,
                        productos: [{ productoId: primerProducto.productoId, cantidad: nuevaCantidad }]
                    });
                } catch (e: any) {
                    console.log(`Hubo un error: ${e.message}`);
                }
                break;
            case 5:
                try {
                    const idBusc = await rl.question("Id del pedido a buscar: ");
                    const pedidos = await pedidoService.listar();
                    const pedidoEncontrado = pedidos.find(p => p.id === idBusc);

                    if (!pedidoEncontrado) {
                        console.log("Pedido no encontrado.");
                    } else {
                        console.log("\nInformación del Pedido");
                        console.log(`ID: ${pedidoEncontrado.id}`);
                        console.log(`Comprador (Usuario ID): ${pedidoEncontrado.usuarioId}`);
                        console.log(`Fecha: ${pedidoEncontrado.fecha}`);
                        console.log(`Total: $${pedidoEncontrado.total}`);
                        console.log("Productos:");
                        console.table(pedidoEncontrado.productos);
                    }
                } catch (e: any) {
                    console.log(`Hubo un error: ${e.message}`);
                }
                break;
        }
    } while (op !== 6);
}