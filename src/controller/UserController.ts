import { Request, Response } from "express";
import UserService from "../services/UserService";


export default class UserController {
    private userService: UserService;

    constructor(userService: UserService) {
        this.userService = userService;
    }

    public async getAllUsers(req: Request, res: Response) {
        try {
            const users = await this.userService.getAllUsers();
            res.status(200).json(users);
        } catch (error) {
            res.status(400).json({ message: (error as Error).message });
        }

    } public async getById(req: Request, res: Response) {
        const { id } = req.params;
        try {
            const user = await this.userService.getById(id as string);
            res.status(200).json(user);
        } catch (error) {
            res.status(400).json({ message: (error as Error).message });
        }

    }

    public async addUser(req: Request, res: Response) {
        try {
            const user = await this.userService.addUser(req.body);
            res.status(201).json(user);
        } catch (error) {
            res.status(400).json({ message: (error as Error).message });
        }

    }

    public async updateUser(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const user = await this.userService.updateUser(id as string, req.body);
            res.status(200).json(user);
        } catch (error) {
            res.status(400).json({ message: (error as Error).message });
        }

    }

    public async deleteUser(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await this.userService.deleteUser(id as string);
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ message: (error as Error).message });
        }

    }
}
