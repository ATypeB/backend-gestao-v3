import { AssinaturaRepositoryPrisma } from "../../infrastructure/prisma/AssinaturaRepositoryPrisma.js";
import { computeAssinaturaStatus } from "../../domain/rules/statusCalculator.js";

export async function listarAssinaturas(tipo = "TODOS") {

  const assinaturas = await AssinaturaRepositoryPrisma.findAll();


  const assinaturasComStatus = assinaturas.map(a => {
    const status = computeAssinaturaStatus(a);
    return { ...a, status };
  });

  if (tipo === "TODOS") return assinaturasComStatus;

  const filtro = tipo.toUpperCase();
  return assinaturasComStatus.filter(a => a.status === filtro);
}
