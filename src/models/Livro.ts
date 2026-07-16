export interface ILivro {
    id?: number;
    titulo: string;
    anoPublicacao?: number;
    quantidadeTotal: number;
    quantidadeDisponivel: number;
    autorId: number;
    autorNome?: string; // usado só quando a consulta faz JOIN com autores
}

export class Livro implements ILivro {
    id?: number;
    titulo: string;
    anoPublicacao?: number;
    quantidadeTotal: number;
    quantidadeDisponivel: number;
    autorId: number;

    constructor(
        titulo: string,
        quantidadeTotal: number,
        autorId: number,
        anoPublicacao?: number,
        id?: number
    ) {
        if (!titulo || titulo.trim().length === 0) {
            throw new Error("O título do livro não pode ser vazio.");
        }

        if (!Number.isInteger(quantidadeTotal) || quantidadeTotal < 1) {
            throw new Error("A quantidade total deve ser um número inteiro maior ou igual a 1.");
        }

        if (!autorId) {
            throw new Error("O livro precisa estar vinculado a um autor.");
        }

        this.titulo = titulo.trim();
        this.quantidadeTotal = quantidadeTotal;
        this.quantidadeDisponivel = quantidadeTotal; // ao cadastrar, tudo está disponível
        this.autorId = autorId;
        this.anoPublicacao = anoPublicacao;
        this.id = id;
    }
}
