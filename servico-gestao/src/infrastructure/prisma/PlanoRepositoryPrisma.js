import prisma from "../database/db.js";

export const PlanoRepositoryPrisma = {
  async findAll() {
    return prisma.plano.findMany();
  },

  async findById(id) {
    return prisma.plano.findUnique({
      where: { id }
    });
  },

  async updateCusto(id, custoMensal) {
    return prisma.plano.update({
      where: { id },
      data: { custoMensal }
    });
  }
};
