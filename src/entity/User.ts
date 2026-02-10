import {
    Entity,
    PrimaryGeneratedColumn,
    Column
} from "typeorm";

@Entity("users")
export class User {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ type: "varchar", nullable: false, })
    nome!: string;

    @Column({ type: "varchar", unique: true })
    email!: string;

    @Column({ type: "varchar", nullable: false })
    genero!: string;

    @Column({ type: "varchar" })
    password!: string;

    @Column({ type: "boolean", default: true })
    status!: boolean;
}