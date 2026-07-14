import { AutorRepository } from "../repositories/AutorRepository";
import { Autor, IAutor } from "../models/Autor";

export class AutorService {
    private autorRepository: AutorRepository;

    constructor() {
        this.autorRepository = new AutorRepository();
    }

    async cadastrar(nome: string, nacionalidade?: string): Promise<IAutor> {
        // A classe Autor já valida se o nome é vazio (lança erro se for).
        const novoAutor = new Autor(nome, nacionalidade);
        return this.autorRepository.criar(novoAutor);
    }

    async listar(): Promise<IAutor[]> {
        return this.autorRepository.listarTodos();
    }

    async buscarPorId(id: number): Promise<IAutor> {
        const autor = await this.autorRepository.buscarPorId(id);

        if (!autor) {
            throw new Error(`Autor com id ${id} não foi encontrado.`);
        }

        return autor;
    }

    async atualizar(id: number, nome: string, nacionalidade?: string): Promise<IAutor> {
        // Reaproveita a validação do construtor da classe Autor.
        const autorValidado = new Autor(nome, nacionalidade);

        // Garante que o autor existe antes de tentar atualizar (RF13).
        await this.buscarPorId(id);

        const autorAtualizado = await this.autorRepository.atualizar(id, autorValidado);

        if (!autorAtualizado) {
            throw new Error(`Não foi possível atualizar o autor com id ${id}.`);
        }

        return autorAtualizado;
    }

    async remover(id: number): Promise<void> {
        // Garante que o autor existe antes de tentar remover (RF13).
        await this.buscarPorId(id);

        const removido = await this.autorRepository.remover(id);

        if (!removido) {
            throw new Error(`Não foi possível remover o autor com id ${id}.`);
        }
    }
}
