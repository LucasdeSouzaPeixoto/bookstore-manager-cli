import { pool } from "../database/connection";
import { ICliente } from "../models/Cliente";

export class ClienteRepository {

    async criar(cliente: ICliente): Promise<ICliente> {
        const resultado = await pool.query(
            "INSERT INTO clientes (nome, email) VALUES ($1, $2) RETURNING *",
            [cliente.nome, cliente.email]
        );
        return resultado.rows[0];
    }

    async listarTodos(): Promise<ICliente[]> {
        const resultado = await pool.query("SELECT * FROM clientes ORDER BY id");
        return resultado.rows;
    }

    async buscarPorId(id: number): Promise<ICliente | null> {
        const resultado = await pool.query(
            "SELECT * FROM clientes WHERE id = $1",
            [id]
        );
        return resultado.rows[0] ?? null;
    }

    async buscarPorEmail(email: string): Promise<ICliente | null> {
        const resultado = await pool.query(
            "SELECT * FROM clientes WHERE email = $1",
            [email]
        );
        return resultado.rows[0] ?? null;
    }

    async atualizar(id: number, cliente: ICliente): Promise<ICliente | null> {
        const resultado = await pool.query(
            "UPDATE clientes SET nome = $1, email = $2 WHERE id = $3 RETURNING *",
            [cliente.nome, cliente.email, id]
        );
        return resultado.rows[0] ?? null;
    }

    async remover(id: number): Promise<boolean> {
        const resultado = await pool.query("DELETE FROM clientes WHERE id = $1", [id]);
        return (resultado.rowCount ?? 0) > 0;
    }
}
