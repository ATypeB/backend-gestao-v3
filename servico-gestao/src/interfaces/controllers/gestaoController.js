import { listarAssinaturas } from "../../application/usecases/ListarAssinaturasUseCase.js";
import { criarAssinatura } from "../../application/usecases/CriarAssinaturaUseCase.js";
import { atualizarAssinatura } from "../../application/usecases/AtualizarAssinaturaUseCase.js";

import { ClienteRepositoryPrisma } from "../../infrastructure/prisma/ClienteRepositoryPrisma.js";
import { PlanoRepositoryPrisma } from "../../infrastructure/prisma/PlanoRepositoryPrisma.js";
import { AssinaturaRepositoryPrisma } from "../../infrastructure/prisma/AssinaturaRepositoryPrisma.js";
import { buscarAssinaturaPorId } from "../../application/usecases/BuscarAssinaturaPorIdUseCase.js";


export const GestaoController = {
  
  async listarClientes(req, res) {
    const clientes = await ClienteRepositoryPrisma.findAll();
    return res.json(clientes);
  },

  async listarPlanos(req, res) {
    const planos = await PlanoRepositoryPrisma.findAll();
    return res.json(planos);
  },

  async criarAssinatura(req, res) {
    try {
      const assinatura = await criarAssinatura(req.body);
      return res.status(201).json(assinatura);
    } catch (err) {
      console.error(err);
      return res.status(400).json({ erro: err.message });
    }
  },

  async atualizarCustoPlano(req, res) {
    try {
      const idPlano = Number(req.params.idPlano);
      const { custoMensal } = req.body;

      const atualizado = await PlanoRepositoryPrisma.updateCusto(idPlano, custoMensal);
      return res.json(atualizado);
    } catch (err) {
      return res.status(404).json({ erro: "Plano não encontrado" });
    }
  },

  async listarAssinaturasPorTipo(req, res) {
    const tipo = String(req.params.tipo).toUpperCase();
    const assinaturas = await listarAssinaturas(tipo);
    return res.json(assinaturas);
  },

  async listarAssinaturasPorCliente(req, res) {
    const codcli = Number(req.params.codcli);
    const assinaturas = await AssinaturaRepositoryPrisma.findByCliente(codcli);
    return res.json(assinaturas);
  },

  async listarAssinaturasPorPlano(req, res) {
    const codplano = Number(req.params.codplano);
    const assinaturas = await AssinaturaRepositoryPrisma.findByPlano(codplano);
    return res.json(assinaturas);
  },

  async atualizarAssinatura(req, res) {
    try {
      const codAss = Number(req.params.codAss);
      const dados = req.body;

      const assinatura = await atualizarAssinatura(codAss, dados);
      return res.json({
        mensagem: "Assinatura atualizada com sucesso",
        assinatura
      });

    } catch (err) {
      console.error(err);
      return res.status(500).json({ erro: "Erro ao atualizar assinatura" });
    }
  },

  async buscarAssinaturaPorId(req, res) {
  try {
    const codAss = Number(req.params.codAss);

    const assinatura = await buscarAssinaturaPorId(codAss);

    if (!assinatura) {
      return res.status(404).json({ erro: "Assinatura não encontrada" });
    }

    return res.json(assinatura);

  } catch (err) {
    console.error(err);
    return res.status(500).json({ erro: "Erro ao buscar assinatura" });
  }
}



};
