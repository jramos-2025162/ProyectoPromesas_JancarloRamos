import { readFile, writeFile } from "fs/promises";
import { Usuario } from "../models/Usuario";

export class UsuarioRepository {

    private ruta = "./src/data/usuarios.json";

    async obtenerUsuarios(): Promise<Usuario[]> {
        try {
            const datos = await readFile(this.ruta, "utf8");
            return JSON.parse(datos);
        } catch (error) {
            return [];
        }
    }

    async guardarUsuario(usuario: Usuario[]): Promise<void> {
        try {
            await writeFile(
                this.ruta,
                JSON.stringify(usuario, null, 4)
            )
        } catch (error) {
            console.log("Error al guardar el usuario:");
            throw error;

        }
    }
}