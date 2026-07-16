import { pool } from "../database/connection";

export interface ILivroDisponivel {
    id: number;
    titulo: string;
    quantidade_disponivel: number;
}

export interface ILivroEmprestado {
    id: number;
    titulo: string;
    emprestimos_ativos: number;
}

export interface ILivrosPorAutor {
    autor: string;
    quantidade_livros: number;
}

export interface IEmprestimosPorLivro {
    titulo: string;
    total_emprestimos: number;
}

export interface IClienteComEmprestimoAtivo {
    nome: string;
    emprestimos_ativos: number;
}

export class RelatorioRepository {

    // Relatório 1: livros disponíveis (SELECT simples com WHERE e ORDER BY).
    async livrosDisponiveis(): Promise<ILivroDisponivel[]> {
        const resultado = await pool.query(
            `SELECT id, titulo, quantidade_disponivel
             FROM livros
             WHERE quantidade_disponivel > 0
             ORDER BY titulo`
        );
        return resultado.rows;
    }

    // Relatório 2: livros com pelo menos um empréstimo ativo (INNER JOIN + GROUP BY + COUNT).
    async livrosEmprestados(): Promise<ILivroEmprestado[]> {
        const resultado = await pool.query(
            `SELECT l.id, l.titulo, COUNT(e.id) AS emprestimos_ativos
             FROM livros l
             INNER JOIN emprestimos e ON e.livro_id = l.id
             WHERE e.devolvido = FALSE
             GROUP BY l.id, l.titulo
             ORDER BY l.titulo`
        );
        return resultado.rows;
    }

    // Relatório 3: quantidade de livros cadastrados por autor (LEFT JOIN - inclui autores sem livros ainda).
    async livrosCadastradosPorAutor(): Promise<ILivrosPorAutor[]> {
        const resultado = await pool.query(
            `SELECT a.nome AS autor, COUNT(l.id) AS quantidade_livros
             FROM autores a
             LEFT JOIN livros l ON l.autor_id = a.id
             GROUP BY a.nome
             ORDER BY quantidade_livros DESC`
        );
        return resultado.rows;
    }

    // Relatório 4: quantidade de empréstimos (histórico completo) por livro, com LIMIT (top 10).
    async quantidadeEmprestimosPorLivro(): Promise<IEmprestimosPorLivro[]> {
        const resultado = await pool.query(
            `SELECT l.titulo, COUNT(e.id) AS total_emprestimos
             FROM livros l
             LEFT JOIN emprestimos e ON e.livro_id = l.id
             GROUP BY l.titulo
             ORDER BY total_emprestimos DESC
             LIMIT 10`
        );
        return resultado.rows;
    }

    // Relatório 5: clientes com empréstimos ainda não devolvidos (INNER JOIN + GROUP BY + COUNT).
    async clientesComEmprestimosAtivos(): Promise<IClienteComEmprestimoAtivo[]> {
        const resultado = await pool.query(
            `SELECT c.nome, COUNT(e.id) AS emprestimos_ativos
             FROM clientes c
             INNER JOIN emprestimos e ON e.cliente_id = c.id
             WHERE e.devolvido = FALSE
             GROUP BY c.nome
             ORDER BY emprestimos_ativos DESC`
        );
        return resultado.rows;
    }
}
