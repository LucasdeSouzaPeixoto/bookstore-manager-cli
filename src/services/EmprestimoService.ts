import { EmprestimoRepository } from "../repositories/EmprestimoRepository";
import { LivroService } from "./LivroService";
import { ClienteService } from "./ClienteService";
import { Emprestimo, IEmprestimo } from "../models/Emprestimo";

export class EmprestimoService {
    private emprestimoRepository: EmprestimoRepository;
    private livroService: LivroService;
    private clienteService: ClienteService;

    constructor() {
        this.emprestimoRepository = new EmprestimoRepository();
        // De novo, reaproveitando os Services que já existem em vez de duplicar
        // validações de "existe ou não existe" (RF20).
        this.livroService = new LivroService();
        this.clienteService = new ClienteService();
    }

    async registrarEmprestimo(livroId: number, clienteId: number): Promise<IEmprestimo> {
        // 1) Existência do cliente (RF10 / RF13).
        await this.clienteService.buscarPorId(clienteId);

        // 2) Existência do livro + disponibilidade (RF10 / RF13) e já baixa o estoque.
        //    Se o livro não existir ou não tiver disponibilidade, este método lança o erro sozinho.
        await this.livroService.decrementarDisponibilidade(livroId);

        const novoEmprestimo = new Emprestimo(livroId, clienteId);
        return this.emprestimoRepository.criar(novoEmprestimo);
    }

    async listar(): Promise<IEmprestimo[]> {
        return this.emprestimoRepository.listarTodos();
    }

    async buscarPorId(id: number): Promise<IEmprestimo> {
        const emprestimo = await this.emprestimoRepository.buscarPorId(id);

        if (!emprestimo) {
            throw new Error(`Empréstimo com id ${id} não foi encontrado.`);
        }

        return emprestimo;
    }

    async registrarDevolucao(id: number): Promise<IEmprestimo> {
        const emprestimo = await this.buscarPorId(id); // RF13 - empréstimo inexistente

        if (emprestimo.devolvido) {
            throw new Error(`O empréstimo ${id} já foi devolvido anteriormente.`);
        }

        const emprestimoAtualizado = await this.emprestimoRepository.registrarDevolucao(id);

        // Devolveu o livro: repõe uma unidade na disponibilidade (RF11).
        await this.livroService.incrementarDisponibilidade(emprestimo.livroId);

        return emprestimoAtualizado as IEmprestimo;
    }
}
