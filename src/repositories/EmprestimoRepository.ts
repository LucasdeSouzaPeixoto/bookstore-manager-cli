import { pool } from "../database/connection";
import { IEmprestimo } from "../models/Emprestimo";

export class EmprestimoRepository {

    async criar(emprestimo: IEmprestimo): Promise<IEmprestimo> {
        const resultado = await pool.query(
            "INSERT INTO emprestimos (livro_id, cliente_id) VALUES ($1, $2) RETURNING *",
            [emprestimo.livroId, emprestimo.clienteId]
        );
        return this.mapearLinha(resultado.rows[0]);
    }

    // JOIN com livros E clientes na mesma consulta (RF12 - listagem com livro, cliente e data).
    async listarTodos(): Promise<IEmprestimo[]> {
        const resultado = await pool.query(
            `SELECT e.*, l.titulo AS livro_titulo, c.nome AS cliente_nome
             FROM emprestimos e
             INNER JOIN livros l ON l.id = e.livro_id
             INNER JOIN clientes c ON c.id = e.cliente_id
             ORDER BY e.id`
        );
        return resultado.rows.map(this.mapearLinha);
    }

    async buscarPorId(id: number): Promise<IEmprestimo | null> {
        const resultado = await pool.query(
            `SELECT e.*, l.titulo AS livro_titulo, c.nome AS cliente_nome
             FROM emprestimos e
             INNER JOIN livros l ON l.id = e.livro_id
             INNER JOIN clientes c ON c.id = e.cliente_id
             WHERE e.id = $1`,
            [id]
        );
        return resultado.rows[0] ? this.mapearLinha(resultado.rows[0]) : null;
    }

    async registrarDevolucao(id: number): Promise<IEmprestimo | null> {
        const resultado = await pool.query(
            `UPDATE emprestimos
             SET devolvido = TRUE, data_devolucao = CURRENT_DATE
             WHERE id = $1 RETURNING *`,
            [id]
        );
        return resultado.rows[0] ? this.mapearLinha(resultado.rows[0]) : null;
    }

    private mapearLinha(linha: any): IEmprestimo {
        return {
            id: linha.id,
            livroId: linha.livro_id,
            clienteId: linha.cliente_id,
            dataEmprestimo: linha.data_emprestimo,
            dataDevolucao: linha.data_devolucao,
            devolvido: linha.devolvido,
            livroTitulo: linha.livro_titulo,
            clienteNome: linha.cliente_nome,
        };
    }
}
