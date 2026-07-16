import { ClienteRepository } from "../repositories/ClienteRepository";
import { Cliente, ICliente } from "../models/Cliente";

export class ClienteService {
    private clienteRepository: ClienteRepository;

    constructor() {
        this.clienteRepository = new ClienteRepository();
    }

    async cadastrar(nome: string, email: string): Promise<ICliente> {
        const novoCliente = new Cliente(nome, email); // valida nome e formato do e-mail

        // Verifica duplicidade ANTES de tentar inserir (RF13 - registros duplicados).
        const existente = await this.clienteRepository.buscarPorEmail(novoCliente.email);
        if (existente) {
            throw new Error(`Já existe um cliente cadastrado com o e-mail ${novoCliente.email}.`);
        }

        return this.clienteRepository.criar(novoCliente);
    }

    async listar(): Promise<ICliente[]> {
        return this.clienteRepository.listarTodos();
    }

    async buscarPorId(id: number): Promise<ICliente> {
        const cliente = await this.clienteRepository.buscarPorId(id);

        if (!cliente) {
            throw new Error(`Cliente com id ${id} não foi encontrado.`);
        }

        return cliente;
    }

    async atualizar(id: number, nome: string, email: string): Promise<ICliente> {
        const clienteValidado = new Cliente(nome, email);

        await this.buscarPorId(id); // garante que o cliente existe

        // Se o e-mail mudou, confirma que o novo e-mail não pertence a OUTRO cliente.
        const clienteComEsseEmail = await this.clienteRepository.buscarPorEmail(clienteValidado.email);
        if (clienteComEsseEmail && clienteComEsseEmail.id !== id) {
            throw new Error(`O e-mail ${clienteValidado.email} já está em uso por outro cliente.`);
        }

        const clienteAtualizado = await this.clienteRepository.atualizar(id, clienteValidado);

        if (!clienteAtualizado) {
            throw new Error(`Não foi possível atualizar o cliente com id ${id}.`);
        }

        return clienteAtualizado;
    }

    async remover(id: number): Promise<void> {
        await this.buscarPorId(id);

        const removido = await this.clienteRepository.remover(id);

        if (!removido) {
            throw new Error(`Não foi possível remover o cliente com id ${id}.`);
        }
    }
}
