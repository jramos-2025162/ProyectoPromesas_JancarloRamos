import { UsuarioService } from "../services/UsuarioService";
import { rl } from "../utils/Readline";
import { menuPrincipal } from "./MenuPrincipal";
import { Rol } from "../models/Rol";
import { Estado } from "../models/Estado";

const usuarioService = new UsuarioService();

export async function iniciarFlujoLogin() {
    let opcion = 0;
    do {
        console.log("\nSistema de Acceso");
        console.log("\nSi no tienes una cuenta, puedes registrarte como nuevo usuario.");
        console.log("1. Iniciar Sesión (Login)");
        console.log("2. Registrar Nuevo Usuario");
        console.log("3. Salir");
        opcion = Number(await rl.question("Seleccione una opción: "));

        switch (opcion) {
            case 1:
                await ejecutarLogin();
                break;
            case 2:
                await registrarUsuarioDesdeLogin();
                break;
            case 3:
                console.log("Saliendo del programa, gracias por usarlo...");
                rl.close();
                process.exit(0);
            default:
                console.log("Opción no válida.");
        }
    } while (opcion !== 3);
}

async function ejecutarLogin() {
    console.log("\nLogin");
    const correo = await rl.question("Correo: ");
    const password = await rl.question("Contraseña: ");

    const usuarios = await usuarioService.listar();
    const usuarioEncontrado = usuarios.find(u => u.correo === correo && u.password === password);

    if (usuarioEncontrado) {
        if (usuarioEncontrado.estado !== 'ACTIVO') {
            console.log(`Tu usuario se encuentra: ${usuarioEncontrado.estado}. No puedes ingresar.`);
            await rl.question("Presione Enter para continuar...");
            return;
        }
        console.log(`\nBienvenido  ${usuarioEncontrado.nombre}. Acceso autorizado.`);
        await rl.question("Presione Enter para ir al Menú Principal...");
        await menuPrincipal();
    } else {
        console.log("\nHubo un error: Correo o contraseña incorrectos.");
        let opcionError = "";
        do {
            opcionError = await rl.question("¿Desea volver a intentarlo? (Si/No): ");
            if (opcionError.toUpperCase() === 'Si') {
                await ejecutarLogin();
                break;
            } else if (opcionError.toUpperCase() === 'No') {
                break;
            }
        } while (true);
    }
}

async function registrarUsuarioDesdeLogin() {
    console.log("\nRegistro de Nuevo Usuario");
    try {
        const id = await rl.question("Ingrese ID único: ");
        const nombre = await rl.question("Ingrese Nombre: ");
        const apellido = await rl.question("Ingrese Apellido: ");
        const edad = Number(await rl.question("Ingrese Edad: "));
        const correo = await rl.question("Ingrese Correo: ");
        const password = await rl.question("Ingrese Contraseña (mínimo 5 caracteres): ");

        await usuarioService.agregar({
            id,
            nombre,
            apellido,
            edad,
            correo,
            password,
            rol: Rol.USUARIO,
            estado: 'ACTIVO'
        });

        await rl.question("\nRegistro exitoso. Presione Enter para ir al Login...");
    } catch (error: any) {
        console.log(`\nError al registrar: ${error.message}`);
        await rl.question("Presione Enter para regresar...");
    }
}