import express from "express";
import cors from "cors";
import faturamentoRoutes from "./interfaces/routes/faturamentoRoutes.js";
import { connect as iniciarRabbit } from "./infrastructure/events/publisher.js";

const app = express();
app.use(cors());
app.use(express.json());

// inicia conexão com RabbitMQ ao subir o serviço
iniciarRabbit();

app.use("/", faturamentoRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {  
  console.log(`ServicoFaturamento rodando na porta ${PORT}`);
});
