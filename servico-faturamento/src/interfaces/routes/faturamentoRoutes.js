import { Router } from "express";
import { registrarPagamentoController } from "../controllers/faturamentoController.js";

const router = Router();

router.post("/registrarpagamento", registrarPagamentoController);

export default router;
