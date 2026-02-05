import { Router } from "express"
import ArtefatoController from '../controllers/ArtefatoController.js'
import ArtefatoService from '../services/ArtefatoService.js'

const artefatoRouter = Router();
const artefatoService = new ArtefatoService();
const artefatoController = new ArtefatoController(artefatoService);

artefatoRouter.get('/artefatos', (req, res) => artefatoController.getAllArtefatos(req, res));
artefatoRouter.post('/artefatos', (req, res) => artefatoController.addArtefato(req, res));
artefatoRouter.put('/artefatos/:id', (req, res) => artefatoController.updateArtefato(req, res));
artefatoRouter.delete('/artefatos/:id', (req, res) => artefatoController.deleteArtefato(req, res));
artefatoRouter.get('/artefatos/:id', (req, res) => artefatoController.buscaArtefato(req, res));

export default artefatoRouter;