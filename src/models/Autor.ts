// Interface: define o "formato" de um Autor (o que ele TEM).
// É usada, por exemplo, quando o Repository devolve uma linha do banco.
export interface IAutor {
    id?: number;
    nome: string;
    nacionalidade?: string;
}

// Classe: representa um Autor "novo" sendo criado na aplicação,
// já garantindo uma regra mínima (nome não pode ser vazio)
// antes mesmo de chegar ao Service.
export class Autor implements IAutor {
    id?: number;
    nome: string;
    nacionalidade?: string;

    constructor(nome: string, nacionalidade?: string, id?: number) {
        if (!nome || nome.trim().length === 0) {
            throw new Error("O nome do autor não pode ser vazio.");
        }

        this.nome = nome.trim();
        this.nacionalidade = nacionalidade;
        this.id = id;
    }
}
