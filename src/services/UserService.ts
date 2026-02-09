import "reflect-metadata"
import { appDataSource } from "../datasource/appDataSource";
import { User } from "../entity/User";

export default class UserService {
    private userRepository = appDataSource.getRepository(User);

    public async getAllUsers(): Promise<User[]> {
        const users = await this.userRepository.find(
            { where: { status: true } }
        );
        return users
    }

    public async getById(id: string): Promise<User> {
        const userById = await this.userRepository.findOneBy({ id })
        if (!userById) {
            throw new Error("Usuário não encontrado.")
        }

        return userById;
    }

    public async addUser(data: User): Promise<User> {
        const { email, nome, password } = data
        const userExist = await this.userRepository.findOne({
            where: { email }
        })

        if (userExist) {
            throw new Error("Este email já está em uso.")
        }

        if (nome.length < 6) {
            throw new Error("O nome de usuário deve ter mais de 5 caracteres.")
        }

        if (password.length < 7) {
            throw new Error("A senha deve ter mais de 6 caracteres")
        }

        const newUser = this.userRepository.create(data);

        await this.userRepository.save(newUser);

        return newUser;
    }

    public async updateUser(id: string, data: Partial<User>): Promise<User> {

        const userExist = await this.userRepository.findOneBy({ id });

        if (!userExist) {
            throw new Error("Usuário não encontrado.")
        }

        const update = this.userRepository.merge(userExist, data);
        const updatedUser = this.userRepository.save(update);

        return updatedUser;
    }

    public async deleteUser(id: string): Promise<User> {
        const userExist = await this.userRepository.findOneBy({ id });

        if (!userExist) {
            throw new Error("Usuário não encontrado.");
        }

        if (!userExist.status) {
            throw new Error("Usuário já está inativo.");
        }

        userExist.status = false;

        await this.userRepository.save(userExist);

        return userExist

    }
}