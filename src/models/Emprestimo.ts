export interface IEmprestimo {
    id?: number;
    livroId: number;
    clienteId: number;
    dataEmprestimo?: string;
    dataDevolucao?: string | null;
    devolvido?: boolean;
    livroTitulo?: string;   // preenchido só quando a consulta faz JOIN
    clienteNome?: string;   // preenchido só quando a consulta faz JOIN
}

export class Emprestimo implements IEmprestimo {
    id?: number;
    livroId: number;
    clienteId: number;

    constructor(livroId: number, clienteId: number, id?: number) {
        if (!livroId) {
            throw new Error("O empréstimo precisa estar vinculado a um livro.");
        }

        if (!clienteId) {
            throw new Error("O empréstimo precisa estar vinculado a um cliente.");
        }

        this.livroId = livroId;
        this.clienteId = clienteId;
        this.id = id;
    }
}
