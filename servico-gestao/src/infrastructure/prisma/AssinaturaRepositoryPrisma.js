import prisma from "../database/db.js";

export const AssinaturaRepositoryPrisma = {
  async findAll() {
    return prisma.assinatura.findMany();
  },

  async findById(id) {
    return prisma.assinatura.findUnique({
      where: { id }
    });
  },

  async create(data) {
    return prisma.assinatura.create({ data });
  },

  async update(id, data) {
    return prisma.assinatura.update({
      where: { id },
      data
    });
  },

  async findByCliente(codCli) {
    return prisma.assinatura.findMany({
      where: { codCli }
    });
  },

  async findByPlano(codPlano) {
    return prisma.assinatura.findMany({
      where: { codPlano }
    });
  }
};
