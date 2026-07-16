import { pool } from "../database/connection";
import { ILivro } from "../models/Livro";

export class LivroRepository {

    async criar(livro: ILivro): Promise<ILivro> {
        const resultado = await pool.query(
            `INSERT INTO livros (titulo, ano_publicacao, quantidade_total, quantidade_disponivel, autor_id)
             VALUES ($1, $2, $3, $4, $5) RETURNING *`,
            [livro.titulo, livro.anoPublicacao ?? null, livro.quantidadeTotal, livro.quantidadeDisponivel, livro.autorId]
        );
        return this.mapearLinha(resultado.rows[0]);
    }

    // JOIN: em vez de mostrar só o autor_id (um número sem sentido pro usuário),
    // trazemos o nome do autor já pronto na mesma consulta.
    async listarTodos(): Promise<ILivro[]> {
        const resultado = await pool.query(
            `SELECT l.*, a.nome AS autor_nome
             FROM livros l
             INNER JOIN autores a ON a.id = l.autor_id
             ORDER BY l.id`
        );
        return resultado.rows.map(this.mapearLinha);
    }

    async buscarPorId(id: number): Promise<ILivro | null> {
        const resultado = await pool.query(
            `SELECT l.*, a.nome AS autor_nome
             FROM livros l
             INNER JOIN autores a ON a.id = l.autor_id
             WHERE l.id = $1`,
            [id]
        );
        return resultado.rows[0] ? this.mapearLinha(resultado.rows[0]) : null;
    }

    async atualizar(id: number, livro: ILivro): Promise<ILivro | null> {
        const resultado = await pool.query(
            `UPDATE livros
             SET titulo = $1, ano_publicacao = $2, quantidade_total = $3,
                 quantidade_disponivel = $4, autor_id = $5
             WHERE id = $6 RETURNING *`,
            [livro.titulo, livro.anoPublicacao ?? null, livro.quantidadeTotal,
             livro.quantidadeDisponivel, livro.autorId, id]
        );
        return resultado.rows[0] ? this.mapearLinha(resultado.rows[0]) : null;
    }

    async remover(id: number): Promise<boolean> {
        const resultado = await pool.query("DELETE FROM livros WHERE id = $1", [id]);
        return (resultado.rowCount ?? 0) > 0;
    }

    // Método específico que vamos reaproveitar no módulo de Empréstimos (Fase 2 seguinte).
    async atualizarQuantidadeDisponivel(id: number, novaQuantidade: number): Promise<void> {
        await pool.query(
            "UPDATE livros SET quantidade_disponivel = $1 WHERE id = $2",
            [novaQuantidade, id]
        );
    }

    // Converte o formato "snake_case" do banco (ano_publicacao) para "camelCase" do TypeScript (anoPublicacao).
    private mapearLinha(linha: any): ILivro {
        return {
            id: linha.id,
            titulo: linha.titulo,
            anoPublicacao: linha.ano_publicacao,
            quantidadeTotal: linha.quantidade_total,
            quantidadeDisponivel: linha.quantidade_disponivel,
            autorId: linha.autor_id,
            autorNome: linha.autor_nome,
        };
    }
}
