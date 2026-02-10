import "reflect-metadata";
import express from 'express';

import { appDataSource } from "../src/datasource/appDataSource";
import indexRouter from "./routes/index.routes";

const PORT = 6060

const app = express();

app.use(express.json());

app.use(indexRouter);

appDataSource.initialize()
    .then(() => {
        console.log("Conectou ao banco.")

        app.listen(PORT, () => {
            `Server is running in port: ${PORT}`
        })
    }).catch((error) => {
        console.log(error)
    })