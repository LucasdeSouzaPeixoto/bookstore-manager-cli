import { pool } from "../database/connection";
import { IAutor } from "../models/Autor";

export class AutorRepository {

    async criar(autor: IAutor): Promise<IAutor> {
        const resultado = await pool.query(
            "INSERT INTO autores (nome, nacionalidade) VALUES ($1, $2) RETURNING *",
            [autor.nome, autor.nacionalidade ?? null]
        );
        return resultado.rows[0];
    }

    async listarTodos(): Promise<IAutor[]> {
        const resultado = await pool.query("SELECT * FROM autores ORDER BY id");
        return resultado.rows;
    }

    async buscarPorId(id: number): Promise<IAutor | null> {
        const resultado = await pool.query(
            "SELECT * FROM autores WHERE id = $1",
            [id]
        );
        return resultado.rows[0] ?? null;
    }

    async atualizar(id: number, autor: IAutor): Promise<IAutor | null> {
        const resultado = await pool.query(
            "UPDATE autores SET nome = $1, nacionalidade = $2 WHERE id = $3 RETURNING *",
            [autor.nome, autor.nacionalidade ?? null, id]
        );
        return resultado.rows[0] ?? null;
    }

    async remover(id: number): Promise<boolean> {
        const resultado = await pool.query(
            "DELETE FROM autores WHERE id = $1",
            [id]
        );
        return (resultado.rowCount ?? 0) > 0;
    }
}
