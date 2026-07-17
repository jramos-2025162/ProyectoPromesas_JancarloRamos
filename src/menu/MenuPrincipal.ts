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
        console.log("4. Eliminar Producto");
        console.log("5. Volver");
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
                const idE = await rl.question("Id a eliminar: ");
                await productoService.eliminar(idE);
                break;
        }
    } while (op !== 5);
}

async function moduloPedidos() {
    let op = 0;
    do {
        console.log("\nMenu de Pedidos");
        console.log("1. Listar Pedidos");
        console.log("2. Crear Pedidos");
        console.log("3. Eliminar Pedido");
        console.log("4. Volver");
        op = Number(await rl.question("Seleccione una opción: "));

        switch (op) {
            case 1:
                console.table(await pedidoService.listar());
                break;
            case 2:
                const id = await rl.question("Id del Pedido: ");
                const usuarioId = await rl.question("Id del Usuario comprador: ");
                const productoId = await rl.question("Id del Producto a comprar: ");
                const cantidad = Number(await rl.question("Cantidad: "));

                const prodInfo = await productoService.buscar(productoId);
                if (!prodInfo) {
                    console.log("El producto no existe. Pedido cancelado.");
                    break;
                }

                const total = prodInfo.precio * cantidad;
                await pedidoService.agregar({
                    id, usuarioId, total,
                    productos: [{ productoId, cantidad }],
                    fecha: new Date().toLocaleDateString()
                });
                break;
            case 3:
                const idE = await rl.question("Id del pedido a cancelar: ");
                await pedidoService.eliminar(idE);
                break;
        }
    } while (op !== 4);
}