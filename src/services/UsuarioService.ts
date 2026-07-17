import { UsuarioRepository } from "../data/UsuarioRepository";
import { Usuario } from "../models/Usuario";
export class UsuarioService {
    private repository = new UsuarioRepository();

    async listar(): Promise<Usuario[]> {
        return await this.repository.obtenerUsuarios();
    }


    async agregar(usuario: Usuario): Promise<void> {
        try {
            this.validarCredenciales(usuario.correo, usuario.password);
            const usuarios = await this.repository.obtenerUsuarios();
            const existeId = usuarios.some(u => u.id === usuario.id);
            if (existeId) {
                throw new Error(`El usuario con id ${usuario.id} ya existe`);
            }
            usuarios.push(usuario);
            await this.repository.guardarUsuario(usuarios);
            console.log("Usuario agregado correctamente");
        } catch (error) {
            console.log("Error al guardar el usuario:");
            throw error;
        }

    }


    async buscar(id: string): Promise<Usuario | undefined> {
        const usuarios = await this.repository.obtenerUsuarios();
        return usuarios.find(u => u.id === id);
    }


    async actualizar(usuario: Usuario): Promise<void> {
        try {
            const usuarios = await this.repository.obtenerUsuarios();
            const index = usuarios.findIndex(u => u.id === usuario.id);
            if (index === -1) {
                console.log(`El usuario con id ${usuario.id} no existe`);
                return;
            }
            usuarios[index] = usuario;
            await this.repository.guardarUsuario(usuarios);
            console.log("Usuario actualizado correctamente");
        } catch (error) {
            console.log("Error al actualizar el usuario:");
            throw error;
        }
    }


    async eliminar(id: string): Promise<void> {
        try {
            const usuarios = await this.repository.obtenerUsuarios();
            const nuevos = usuarios.filter(u => u.id !== id);
            if (nuevos.length === usuarios.length) {
                false;
                console.log(`El usuario con id ${id} no existe`);
                return;
            }
            await this.repository.guardarUsuario(nuevos);
            console.log("Usuario eliminado correctamente");
        } catch (error) {
            console.log("Error al eliminar el usuario:");
            throw error;
        }

    }

    // Agrega este método privado al final de la clase UsuarioService en src/services/UsuarioService.ts

    private validarCredenciales(correo: string, password: string): void {
        // Validar formato del correo y dominios permitidos
        const dominiosValidos = ["@gmail.com", "@hotmail.com", "@outlook.com"];
        const tieneDominioValido = dominiosValidos.some(dominio => correo.toLowerCase().endsWith(dominio));
        const tieneArroba = correo.includes("@");

        if (!tieneArroba || !tieneDominioValido) {
            throw new Error("El correo debe incluir una '@' y pertenecer a gmail.com, hotmail.com o outlook.com.");
        }

        // Validar longitud de la contraseña
        if (password.length < 5) {
            throw new Error("La contraseña debe tener como mínimo 5 dígitos.");
        }
    }
}
