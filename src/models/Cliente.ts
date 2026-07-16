export interface ICliente {
    id?: number;
    nome: string;
    email: string;
}

export class Cliente implements ICliente {
    id?: number;
    nome: string;
    email: string;

    constructor(nome: string, email: string, id?: number) {
        if (!nome || nome.trim().length === 0) {
            throw new Error("O nome do cliente não pode ser vazio.");
        }

        if (!this.emailValido(email)) {
            throw new Error("O e-mail informado não é válido.");
        }

        this.nome = nome.trim();
        this.email = email.trim().toLowerCase();
        this.id = id;
    }

    private emailValido(email: string): boolean {
        if (!email) return false;
        // validação simples: precisa ter algo antes e depois de um "@", com um "." no domínio
        const padrao = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return padrao.test(email.trim());
    }
}
