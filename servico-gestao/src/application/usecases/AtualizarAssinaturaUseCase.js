import { AssinaturaRepositoryPrisma } from "../../infrastructure/prisma/AssinaturaRepositoryPrisma.js";
import { computeAssinaturaStatus } from "../../domain/rules/statusCalculator.js";

export async function atualizarAssinatura(id, data) {
  const atual = await AssinaturaRepositoryPrisma.findById(Number(id));

  if (!atual) {
    throw new Error("Assinatura não encontrada");
  }

  let updateData = { ...data };

  // Se a atualização incluir dataUltimoPagamento, recalcula status
  if (data.dataUltimoPagamento) {
    updateData.status = computeAssinaturaStatus({
      ...atual,
      dataUltimoPagamento: data.dataUltimoPagamento
    });
  }

  const assinaturaAtualizada = await AssinaturaRepositoryPrisma.update(
    Number(id),
    updateData
  );

  return assinaturaAtualizada;
}
