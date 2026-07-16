import readlineSync from "readline-sync";
import { LivroService } from "../services/LivroService";

export class LivroController {
    private livroService: LivroService;

    constructor() {
        this.livroService = new LivroService();
    }

    async cadastrar(): Promise<void> {
        try {
            const titulo = readlineSync.question("Título do livro: ");
            const quantidadeTotal = Number(readlineSync.question("Quantidade em estoque: "));
            const autorId = Number(readlineSync.question("ID do autor (já cadastrado): "));
            const anoTexto = readlineSync.question("Ano de publicação (opcional): ");
            const anoPublicacao = anoTexto ? Number(anoTexto) : undefined;

            const livro = await this.livroService.cadastrar(titulo, quantidadeTotal, autorId, anoPublicacao);
            console.log("Livro cadastrado com sucesso:", livro);
        } catch (erro) {
            this.tratarErro(erro);
        }
    }

    async listar(): Promise<void> {
        try {
            const livros = await this.livroService.listar();

            if (livros.length === 0) {
                console.log("Nenhum livro cadastrado ainda.");
                return;
            }

            console.table(livros);
        } catch (erro) {
            this.tratarErro(erro);
        }
    }

    async buscarPorId(): Promise<void> {
        try {
            const id = Number(readlineSync.question("ID do livro: "));
            const livro = await this.livroService.buscarPorId(id);
            console.table([livro]);
        } catch (erro) {
            this.tratarErro(erro);
        }
    }

    async atualizar(): Promise<void> {
        try {
            const id = Number(readlineSync.question("ID do livro a atualizar: "));
            const titulo = readlineSync.question("Novo título: ");
            const quantidadeTotal = Number(readlineSync.question("Nova quantidade total: "));
            const autorId = Number(readlineSync.question("ID do autor: "));
            const anoTexto = readlineSync.question("Novo ano de publicação (opcional): ");
            const anoPublicacao = anoTexto ? Number(anoTexto) : undefined;

            const livro = await this.livroService.atualizar(id, titulo, quantidadeTotal, autorId, anoPublicacao);
            console.log("Livro atualizado com sucesso:", livro);
        } catch (erro) {
            this.tratarErro(erro);
        }
    }

    async remover(): Promise<void> {
        try {
            const id = Number(readlineSync.question("ID do livro a remover: "));
            await this.livroService.remover(id);
            console.log("Livro removido com sucesso.");
        } catch (erro) {
            this.tratarErro(erro);
        }
    }

    private tratarErro(erro: unknown): void {
        if (erro instanceof Error) {
            console.log("Erro:", erro.message);
        } else {
            console.log("Ocorreu um erro inesperado.");
        }
    }
}
