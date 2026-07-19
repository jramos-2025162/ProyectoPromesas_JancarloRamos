import { PedidoRepository } from "../data/PedidoRepository";
import { Pedido } from "../models/Pedido";

export class PedidoService {
    private repository = new PedidoRepository();

    async listar(): Promise<Pedido[]> {
        return await this.repository.obtenerPedidos();
    }

    async agregar(pedido: Pedido): Promise<void> {
        try {
            const pedidos = await this.repository.obtenerPedidos();
            if (pedidos.some(p => p.id === pedido.id)) {
                throw new Error(`El pedido con id ${pedido.id} ya existe`);
            }
            pedidos.push(pedido);
            await this.repository.guardarPedidos(pedidos);
            console.log("Pedido registrado correctamente");
        } catch (error) {
            console.log("Hubo un error al guardar el pedido:");
            throw error;
        }
    }

    async buscar(id: string): Promise<Pedido | undefined> {
        const pedidos = await this.repository.obtenerPedidos();
        return pedidos.find(p => p.id === id);
    }

    async actualizar(pedido: Pedido): Promise<void> {
        try {
            const pedidos = await this.repository.obtenerPedidos();
            const index = pedidos.findIndex(p => p.id === pedido.id);

            if (index === -1) {
                console.log(`El pedido con id ${pedido.id} no existe`);
                return;
            }

            pedidos[index] = pedido;
            await this.repository.guardarPedidos(pedidos);
            console.log("Pedido actualizado correctamente");
        } catch (error) {
            console.log("Hubo un error al actualizar el pedido:");
            throw error;
        }
    }

    async eliminar(id: string): Promise<void> {
        try {
            const pedidos = await this.repository.obtenerPedidos();
            const nuevos = pedidos.filter(p => p.id !== id);
            if (nuevos.length === pedidos.length) {
                console.log(`El pedido con id ${id} no existe`);
                return;
            }
            await this.repository.guardarPedidos(nuevos);
            console.log("Pedido eliminado correctamente");
        } catch (error) {
            console.log("Hubo un error al eliminar el pedido:");
            throw error;
        }
    }
}