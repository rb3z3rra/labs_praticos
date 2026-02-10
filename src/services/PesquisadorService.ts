import { appDataSource } from "../datasource/appDataSource"
import { Pesquisador } from "../entity/Pesquisador";
import { AppError } from "../errors/AppError.js";



class PesquisadorService {
    private pesquisadorRepository = appDataSource.getRepository(Pesquisador)

    public async getAllPesquisadores() {
        return this.pesquisadorRepository.find();
    }

    public async addPesquisador(body: unknown): Promise<Pesquisador> {
        const { nome, senha, especialidade, email, titulacao, matricula, linhaPesquisar, dataNascimento } = body as Pesquisador

        const pesquisadorExist = await this.pesquisadorRepository.findOne({
            where: { email: email }
        })

        if (pesquisadorExist) {
            throw new AppError(400, "O pesquisador já se encontra na base de dados.")
        }

        const newPesquisador = this.pesquisadorRepository.create({
            nome,
            senha,
            especialidade: especialidade || '',
            email,
            titulacao,
            matricula,
            linhaPesquisar: linhaPesquisar || '',
            dataNascimento: dataNascimento || ''
        })
        await this.pesquisadorRepository.save(newPesquisador);
        return newPesquisador

    }

    public async findById(id: string): Promise<Pesquisador> {
        const pesquisadorExist = await this.pesquisadorRepository.findOneBy({ id })

        if (!pesquisadorExist) {
            throw new AppError(404, "Pesquisador não encontrado.")
        }

        return pesquisadorExist
    }

    public async updatePesquisador(id: string, body: Pesquisador) {
        const pesquisadorExiste = await this.pesquisadorRepository.findOneBy({ id })

        if (!pesquisadorExiste) {
            throw new AppError(400, "Pesquisador não encontrado")
        }
        const update = this.pesquisadorRepository.create(body);
        const pesquisadorUpdate = await this.pesquisadorRepository.merge(pesquisadorExiste, update);
        await this.pesquisadorRepository.save(pesquisadorUpdate);
        return pesquisadorUpdate;

    }

    public async deletePesquisador(id: string): Promise<void> {
        const pesquisador = await this.pesquisadorRepository.findOneBy({ id });
        if (!pesquisador) {
            throw new AppError(400, "Pesquisador não encontrado");
        }
        await this.pesquisadorRepository.remove(pesquisador)
    }
}

export default PesquisadorService