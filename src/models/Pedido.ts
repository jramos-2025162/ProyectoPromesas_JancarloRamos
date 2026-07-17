export interface Pedido {
    id: string;
    usuarioId: string;
    productos: { productoId: string; cantidad: number }[];
    total: number;
    fecha: string;
}