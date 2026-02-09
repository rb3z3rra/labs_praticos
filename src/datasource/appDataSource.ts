import 'reflect-metadata';
import { DataSource } from "typeorm";
import { User } from '../entity/User';

export const appDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 5432,
    username: "postgres",
    password: "123",
    database: "apiUser",
    entities: [User],
    logging: true,
    synchronize: true,
})