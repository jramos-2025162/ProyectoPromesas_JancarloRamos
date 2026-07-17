import { ProductoRepository } from "../data/ProductoRepository";
import { Producto } from "../models/Producto";

export class ProductoService {
    private repository = new ProductoRepository();

    private validarValores(precio: number, stock: number): void {
        if (isNaN(precio) || precio <= 0) {
            throw new Error("El precio debe ser un número válido y mayor que cero (positivo).");
        }
        if (isNaN(stock) || stock < 0) {
            throw new Error("El stock debe ser un número válido y no puede ser negativo.");
        }
    }

    async listar(): Promise<Producto[]> {
        return await this.repository.obtenerProductos();
    }

    async agregar(producto: Producto): Promise<void> {
        try {
            this.validarValores(producto.precio, producto.stock);

            const productos = await this.repository.obtenerProductos();
            if (productos.some(p => p.id === producto.id)) {
                throw new Error(`El producto con id ${producto.id} ya existe`);
            }
            productos.push(producto);
            await this.repository.guardarProductos(productos);
            console.log("Producto agregado correctamente");
        } catch (error: any) {
            console.log(`Hubo un error al guardar el producto: ${error.message}`);
            throw error;
        }
    }

    async buscar(id: string): Promise<Producto | undefined> {
        const productos = await this.repository.obtenerProductos();
        return productos.find(p => p.id === id);
    }

    async actualizar(producto: Producto): Promise<void> {
        try {
            this.validarValores(producto.precio, producto.stock);

            const productos = await this.repository.obtenerProductos();
            const index = productos.findIndex(p => p.id === producto.id);
            if (index === -1) {
                console.log(`El producto con id ${producto.id} no existe`);
                return;
            }
            productos[index] = producto;
            await this.repository.guardarProductos(productos);
            console.log("Producto actualizado correctamente");
        } catch (error: any) {
            console.log(`Hubo un error al actualizar el producto: ${error.message}`);
            throw error;
        }
    }

    async eliminar(id: string): Promise<void> {
        try {
            const productos = await this.repository.obtenerProductos();
            const nuevos = productos.filter(p => p.id !== id);
            if (nuevos.length === productos.length) {
                console.log(`El producto con id ${id} no existe`);
                return;
            }
            await this.repository.guardarProductos(nuevos);
            console.log("Producto eliminado correctamente");
        } catch (error) {
            console.log("Hubo un error al eliminar el producto:");
            throw error;
        }
    }
}