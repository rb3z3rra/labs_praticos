import { Router } from "express";
import userRouter from "./user.routes";
import pesquisadorRouter from "./pesquisador.routes";

const indexRouter = Router();

indexRouter.use(userRouter, pesquisadorRouter)

export default indexRouter;