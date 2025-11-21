import { Router } from "express";
import { GestaoController } from "../controllers/GestaoController.js";

const router = Router();

// CLIENTES
router.get("/gerenciaplanos/clientes", GestaoController.listarClientes);

// PLANOS
router.get("/gerenciaplanos/planos", GestaoController.listarPlanos);

// ASSINATURAS
router.post("/gerenciaplanos/assinaturas", GestaoController.criarAssinatura);

// ALTERAR CUSTO DO PLANO
router.patch("/gerenciaplanos/planos/:idPlano", GestaoController.atualizarCustoPlano);

// LISTAR ASSINATURAS POR TIPO (ATIVOS, CANCELADOS, TODOS)
router.get("/gerenciaplanos/assinaturas/:tipo", GestaoController.listarAssinaturasPorTipo);

// LISTAR ASSINATURAS POR CLIENTE
router.get("/gerenciaplanos/asscli/:codcli", GestaoController.listarAssinaturasPorCliente);

// LISTAR ASSINATURAS POR PLANO
router.get("/gerenciaplanos/assinaturaplano/:codplano", GestaoController.listarAssinaturasPorPlano);

// ATUALIZAR STATUS DE UMA ASSINATURA
router.patch("/gerenciaplanos/assinaturaplano/:codAss", GestaoController.atualizarAssinatura);

// BUSCAR ASSINATURA POR ID
router.get("/gerenciaplanos/assinatura/:codAss", GestaoController.buscarAssinaturaPorId);


export default router;
