import "reflect-metadata";
import express from 'express';

import { appDataSource } from "../src/datasource/appDataSource";
import userRouter from "./routes/userRoutes";

const PORT = 6060

const app = express();

app.use(express.json());

app.use(userRouter);

appDataSource.initialize()
    .then(() => {
        console.log("Conectou ao banco.")

        app.listen(PORT, () => {
            `Server is running in port: ${PORT}`
        })
    }).catch((error) => {
        console.log(error)
    })