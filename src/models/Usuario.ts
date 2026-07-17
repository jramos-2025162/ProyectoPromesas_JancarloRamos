import { Rol } from "./Rol";
import { Estado } from "./Estado";

export interface Usuario {
    id : string;
    nombre : string;
    apellido : string;
    edad : number;
    correo : string;
    password : string;
    rol : Rol;
    estado : Estado;
}