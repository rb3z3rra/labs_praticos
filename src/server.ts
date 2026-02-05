import express from "express";


import artefatoRouter from "./routes/artefatoRoutes.js";



const app = express();
const PORT = process.env.PORT || 6060;


app.use(express.json());

app.use('/api', artefatoRouter);

// Tentando se conectar com o banco de dados



app.listen(PORT, () => {
    console.log(`Server is running in port: ${PORT}`)
})
