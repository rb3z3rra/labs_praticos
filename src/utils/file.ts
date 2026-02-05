import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'path';
const __fileName = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__fileName);
const caminhoPasta = path.resolve(__dirname, "..", "database");
// Criamos uma função
export async function readFile(nameFile: string) {
    try {
        const caminhoArquivo = path.resolve(caminhoPasta,
            nameFile)
        const data = await fs.readFile(caminhoArquivo,
            'utf-8')
        return JSON.parse(data);
    } catch (error) {
        console.log(error);

        throw new Error("Erro ao ler arquivo");
    }
}
export async function writeFile(nameFile: string, dados:
    any[]) {
    try {
        const caminhoArquivo = path.resolve(caminhoPasta,
            nameFile)
        await fs.writeFile(caminhoArquivo,
            JSON.stringify(dados, null, 2))
    } catch (error) {
        console.log(error);
        throw new Error("Erro ao escrever no json de sensores")
    }
}