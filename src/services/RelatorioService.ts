import { RelatorioRepository } from "../repositories/RelatorioRepository";

export class RelatorioService {
    private relatorioRepository: RelatorioRepository;

    constructor() {
        this.relatorioRepository = new RelatorioRepository();
    }

    // Relatórios são, por natureza, "só consulta" — não há regra de negócio
    // pra validar aqui, então o Service apenas repassa a chamada ao Repository.
    // Ainda assim mantemos a camada por consistência arquitetural (RNF02).

    async livrosDisponiveis() {
        return this.relatorioRepository.livrosDisponiveis();
    }

    async livrosEmprestados() {
        return this.relatorioRepository.livrosEmprestados();
    }

    async livrosCadastradosPorAutor() {
        return this.relatorioRepository.livrosCadastradosPorAutor();
    }

    async quantidadeEmprestimosPorLivro() {
        return this.relatorioRepository.quantidadeEmprestimosPorLivro();
    }

    async clientesComEmprestimosAtivos() {
        return this.relatorioRepository.clientesComEmprestimosAtivos();
    }
}
