import express from "express";
import cors from "cors";
import gestaoRoutes from "./interfaces/routes/gestaoRoutes.js";
import { startGestaoSubscriber } from "./infrastructure/queue/subscriber.js";


const app = express();
app.use(cors());
app.use(express.json());

app.use("/", gestaoRoutes);


startGestaoSubscriber();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`ServicoGestao rodando na porta ${PORT}`));
