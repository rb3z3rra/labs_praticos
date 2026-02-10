import { z } from "zod";


export const createPesquisadorSchema = z.object({
    nome: z.preprocess(
        (val) => (val === undefined ? "" : val),
        z.string()
            .trim()
            .min(1, "Nome é obrigatório!")

    ),
    email: z.preprocess(
        (val) => (val === undefined ? "" : val),
        z.string()
            .trim()
            .min(1, "Email obrigatório!")
            .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Informe um email válido")
    ),
    senha: z.preprocess(
        (val) => (val === undefined ? "" : val),
        z.string()
            .trim()
            .min(8, "A senha precisa ter pelo menos 8 caracteres!")
    ),
    matricula: z.preprocess(
        (val) => (val === undefined ? "" : val),
        z.string()
            .trim()
            .min(1, "Uma matrícula precisa ser informada!")
    ),
    titulacao: z.string()
        .min(1, "Titulação é obrigatória")
        .refine(
            (val) => ["Graduação", "Especialização", "Mestrado", "Doutorado"].includes(val),
            {
                message: "Titulação inválida. Opções: Graduação, Especialização, Mestrado, Doutorado"
            }
        ),
    dataNascimento: z.preprocess(
        (val) => {
            if (typeof val === "string" || val instanceof Date) {
                const date = new Date(val);
                return isNaN(date.getTime()) ? undefined : date;
            }
            return undefined;
        },
        z.date().refine((val) => {
            const today = new Date();
            let age = today.getFullYear() - val.getFullYear();
            const m = today.getMonth() - val.getMonth();

            // Ajusta a idade se o aniversário ainda não ocorreu no ano atual (2026)
            if (m < 0 || (m === 0 && today.getDate() < val.getDate())) {
                age--;
            }

            return age >= 18;
        }, {
            message: "Você deve ter pelo menos 18 anos."
        }),
    )
})