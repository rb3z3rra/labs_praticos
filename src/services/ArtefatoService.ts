import { readFile, writeFile } from '../utils/file.js';
import type { Artefato } from '../types/Artefato.js';
import { AppError } from '../errors/AppError.js';
import { v4 as uuidv4 } from 'uuid';

class ArtefatoService {
    private fileName = 'artefato.json';
    private artefatoMemoria: Artefato[] = []

    private gerarUUID(): string {
        return uuidv4(); // UUID v4 aleatório
    }

    public async getAllArtefatos(): Promise<Artefato[]> {
        if (this.artefatoMemoria.length > 0) {
            return this.artefatoMemoria;
        }
        const Artefatos = await readFile(this.fileName);
        return Artefatos;
    }
    public async addArtefato(body: unknown): Promise<Artefato> {
        const { nome, origem, poder, descobertoEm } =
            body as Artefato;
        // validations
        if (!nome || !origem) {
            throw new Error("Missing required Artefato fields");
        }
        const Artefatos = await this.getAllArtefatos();
        const newArtefato: Artefato = {
            id: this.gerarUUID(),
            nome,
            origem,
            poder,
            descobertoEm: new Date()
        }
        if (Artefatos.includes(newArtefato)) {
            throw new Error("Artefato already exists");
        }
        Artefatos.push(newArtefato);
        this.artefatoMemoria = Artefatos;
        await writeFile(this.fileName, Artefatos);
        return newArtefato;
    }
    public async updateArtefato(id: string, body: Artefato) {
        const Artefatos = await this.getAllArtefatos();
        const ArtefatoIndex = Artefatos.findIndex(s => s.id === String(id));
        if (ArtefatoIndex === -1) {
            throw new AppError(404, "Artefato não encontrado");
        }
        const updateArtefato = {
            ...Artefatos[ArtefatoIndex],
            ...body
        };
        Artefatos[ArtefatoIndex] = updateArtefato;
        this.artefatoMemoria = Artefatos;
        await writeFile(this.fileName, Artefatos);
        return updateArtefato;
    }

    public async deleteArtefato(id: string) {
        const Artefatos = await this.getAllArtefatos();


        const ArtefatoIndex = Artefatos.findIndex(s => s.id === String(id));
        if (ArtefatoIndex === -1) {
            throw new AppError(404, "Artefato não encontrado");
        }
        Artefatos.splice(ArtefatoIndex, 1);
        this.artefatoMemoria = Artefatos;
        await writeFile(this.fileName, Artefatos);
        return;
    }
    public async buscaArtefato(id: string) {
        const Artefatos = await this.getAllArtefatos();


        const ArtefatoIndex = Artefatos.findIndex(s => s.id === String(id));
        if (ArtefatoIndex === -1) {
            throw new AppError(404, "Artefato não encontrado");
        }

        return Artefatos[ArtefatoIndex];
    }
}
export default ArtefatoService;