import { LivroRepository } from "../repositories/LivroRepository";
import { AutorService } from "./AutorService";
import { Livro, ILivro } from "../models/Livro";

export class LivroService {
    private livroRepository: LivroRepository;
    private autorService: AutorService;

    constructor() {
        this.livroRepository = new LivroRepository();
        // Reaproveitamos o AutorService já pronto em vez de duplicar a lógica
        // de "verificar se o autor existe" (RF20 - evitar duplicação de código).
        this.autorService = new AutorService();
    }

    async cadastrar(titulo: string, quantidadeTotal: number, autorId: number, anoPublicacao?: number): Promise<ILivro> {
        // Se o autor não existir, autorService.buscarPorId já lança o erro sozinho.
        await this.autorService.buscarPorId(autorId);

        const novoLivro = new Livro(titulo, quantidadeTotal, autorId, anoPublicacao);
        return this.livroRepository.criar(novoLivro);
    }

    async listar(): Promise<ILivro[]> {
        return this.livroRepository.listarTodos();
    }

    async buscarPorId(id: number): Promise<ILivro> {
        const livro = await this.livroRepository.buscarPorId(id);

        if (!livro) {
            throw new Error(`Livro com id ${id} não foi encontrado.`);
        }

        return livro;
    }

    async atualizar(
        id: number,
        titulo: string,
        quantidadeTotal: number,
        autorId: number,
        anoPublicacao?: number
    ): Promise<ILivro> {
        const livroAtual = await this.buscarPorId(id); // garante que o livro existe
        await this.autorService.buscarPorId(autorId);  // garante que o autor existe

        // Regra de negócio: se a quantidade total mudou, a quantidade disponível
        // se ajusta na mesma proporção (sem "sumir" com livros já emprestados).
        const diferenca = quantidadeTotal - livroAtual.quantidadeTotal;
        const novaQuantidadeDisponivel = Math.max(0, livroAtual.quantidadeDisponivel + diferenca);

        const livroValidado = new Livro(titulo, quantidadeTotal, autorId, anoPublicacao, id);
        livroValidado.quantidadeDisponivel = novaQuantidadeDisponivel;

        const livroAtualizado = await this.livroRepository.atualizar(id, livroValidado);

        if (!livroAtualizado) {
            throw new Error(`Não foi possível atualizar o livro com id ${id}.`);
        }

        return livroAtualizado;
    }

    async remover(id: number): Promise<void> {
        await this.buscarPorId(id);

        const removido = await this.livroRepository.remover(id);

        if (!removido) {
            throw new Error(`Não foi possível remover o livro com id ${id}.`);
        }
    }
}
