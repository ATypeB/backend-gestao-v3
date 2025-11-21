import { AssinaturaRepositoryPrisma } from "../../infrastructure/prisma/AssinaturaRepositoryPrisma.js";

export async function criarAssinatura(data) {
  const { codCli, codPlano, custoFinal, descricao } = data;

  if (!codCli || !codPlano || custoFinal === undefined) {
    throw new Error("codCli, codPlano e custoFinal são obrigatórios");
  }

  const hoje = new Date();
  const fim = new Date(hoje);
  fim.setDate(fim.getDate() + 365);

  const assinatura = await AssinaturaRepositoryPrisma.create({
    codCli,
    codPlano,
    inicioFidelidade: hoje,
    fimFidelidade: fim,
    custoFinal,
    descricao: descricao || "",
    status: "ATIVO",
    dataUltimoPagamento: null
  });

  return assinatura;
}
