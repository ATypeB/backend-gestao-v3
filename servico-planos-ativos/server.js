import express from "express";
import cors from "cors";
import planosAtivosRoutes from "./src/interfaces/routes/planosAtivosRoutes.js";
import { PagamentoSubscriber } from "./src/infrastructure/rabbitmq/PagamentoSubscriber.js";
import { env } from "./src/config/env.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/", planosAtivosRoutes);

// Iniciar o Subscriber
PagamentoSubscriber.iniciar();

app.listen(env.PORT, () => 
  console.log(`ServicoPlanosAtivos rodando na porta ${env.PORT}`)
);
