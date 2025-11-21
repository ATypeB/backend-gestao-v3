import prisma from "../database/db.js";

export const PagamentoRepositoryPrisma = {
  async create(data) {
    return prisma.pagamento.create({
      data: {
        codAss: data.codAss,
        valorPago: data.valorPago,
        dataPagamento: data.dataPagamento
      }
    });
  }
};
