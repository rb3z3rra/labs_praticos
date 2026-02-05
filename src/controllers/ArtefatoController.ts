import type { Request, Response } from "express";
import type ArtefatoService from "../services/ArtefatoService.js";
import { AppError } from "../errors/AppError.js";

export default class SensorController {
    private artefatoService: ArtefatoService;
    constructor(artefatoService: ArtefatoService) {

        this.artefatoService = artefatoService;
    }
    public async getAllArtefatos(req: Request, res: Response) {
        try {
            const sensors = await
                this.artefatoService.getAllArtefatos();
            res.status(200).json(sensors);
        } catch (error) {
            console.log(error)
            res.status(500).json({ message: "Erro internodo servidor!" })
        }
    }
    public async addArtefato(req: Request, res: Response) {
        try {
            const body = req.body;
            const artefato = await
                this.artefatoService.addArtefato(body);
            res.status(201).json(artefato);
        } catch (error) {
            res.status(400).json({ message: (error as Error).message });
        }
    }

    public async updateArtefato(req: Request, res:
        Response) {
        try {
            const { id } = req.params;
            const body = req.body;

            const sensor = await
                this.artefatoService.updateArtefato(id as string, body);
            res.status(200).json(sensor);
        } catch (error) {
            if (error instanceof AppError) {
                res.status(error.statusCode).json({
                    message: error.message
                });
            } else {
                res.status(500).json({ message: "Errointerno do servidor!" })
            }
        }
    }
    public async deleteArtefato(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await this.artefatoService.deleteArtefato(id as string);
            res.status(204).json({ status: "Artefato deletado" })
        } catch (error) {
            if (error instanceof AppError) {
                res.status(error.statusCode).json({
                    message: error.message
                });
            } else {
                res.status(500).json({ message: "Erro interno do servidor!" });
            }
        }
    }
    public async buscaArtefato(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const artefato = await this.artefatoService.buscaArtefato(id as string);
            res.status(200).json(artefato)
        } catch (error) {
            if (error instanceof AppError) {
                res.status(error.statusCode).json({
                    message: error.message
                });
            } else {
                res.status(500).json({ message: "Erro interno do servidor!" });
            }
        }
    }

} 