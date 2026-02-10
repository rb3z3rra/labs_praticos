import { Router } from "express";
import { validarPesquisador } from "../middleware/validarPesquisador.js"
import { createPesquisadorSchema } from "../validats/createPesquisador.js";
import PesquisadorService from "../services/PesquisadorService.js";
import PesquisadorController from "../controller/PesquisadorController.js";

const pesquisadorRouter = Router();
const pesquisadorService = new PesquisadorService();
const pesquisadorController = new PesquisadorController(pesquisadorService)

pesquisadorRouter.get('/pesquisador', (req, res) => pesquisadorController.getAllPesquisadores(req, res));
pesquisadorRouter.post('/pesquisador', validarPesquisador(createPesquisadorSchema), (req, res) => pesquisadorController.addPesquisador(req, res));
pesquisadorRouter.put('/pesquisador/:id', validarPesquisador(createPesquisadorSchema), (req, res) => pesquisadorController.updatePesquisador(req, res));
pesquisadorRouter.delete('/pesquisador/:id', (req, res) => pesquisadorController.deletePesquisador(req, res));

export default pesquisadorRouter;