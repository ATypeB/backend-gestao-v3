import prisma from "../database/db.js";

export const ClienteRepositoryPrisma = {
  async findAll() {
    return prisma.cliente.findMany();
  },

  async findById(id) {
    return prisma.cliente.findUnique({
      where: { id }
    });
  }
};
