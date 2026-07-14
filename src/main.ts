import { pool } from "./database/connection";
import { iniciarMenuPrincipal } from "./menus/menuPrincipal";

async function main(): Promise<void> {
    try {
        await pool.query("SELECT NOW()"); // valida a conexão antes de iniciar o menu
        console.log("Conectado ao PostgreSQL com sucesso!");

        await iniciarMenuPrincipal();
    } catch (erro) {
        console.error("Erro ao iniciar a aplicação:", erro);
    } finally {
        await pool.end();
    }
}

main();
