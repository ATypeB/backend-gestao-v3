import { AssinaturaRepositoryPrisma } from "../../infrastructure/prisma/AssinaturaRepositoryPrisma.js";

export async function buscarAssinaturaPorId(codAss) {
  const assinatura = await AssinaturaRepositoryPrisma.findById(codAss);
  return assinatura;
}
