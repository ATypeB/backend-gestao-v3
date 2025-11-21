import prisma from '../database/db.js';

async function main() {
  const clientesCount = await prisma.cliente.count();
  if (clientesCount === 0) {
    for (let i = 1; i <= 10; i++) {
      await prisma.cliente.create({ data: { nome: `Cliente ${i}`, email: `cliente${i}@exemplo.com` } });
    }
    console.log('10 clientes criados');
  }

  const planosCount = await prisma.plano.count();
  if (planosCount === 0) {
    const planos = [
      { nome: 'Básico', custoMensal: 29.9, descricao: 'Internet 50 Mbps' },
      { nome: 'Intermediário', custoMensal: 59.9, descricao: 'Internet 150 Mbps' },
      { nome: 'Avançado', custoMensal: 99.9, descricao: 'Internet 300 Mbps' },
      { nome: 'Familiar', custoMensal: 129.9, descricao: 'Internet 500 Mbps' },
      { nome: 'Premium', custoMensal: 199.9, descricao: 'Fibra 1 Gbps' }
    ];
    for (const p of planos) await prisma.plano.create({ data: p });
    console.log('5 planos criados');
  }

  const assinaturasCount = await prisma.assinatura.count();
  if (assinaturasCount === 0) {
    const clientes = await prisma.cliente.findMany();
    const planos = await prisma.plano.findMany();
    for (let i = 0; i < 5; i++) {
      const cliente = clientes[i % clientes.length];
      const plano = planos[i % planos.length];
      const hoje = new Date();
      const fim = new Date(hoje); fim.setDate(fim.getDate() + 365);
      await prisma.assinatura.create({
        data: {
          codCli: cliente.id,
          codPlano: plano.id,
          inicioFidelidade: hoje,
          fimFidelidade: fim,
          custoFinal: plano.custoMensal * 0.8,
          descricao: 'Assinatura seed',
          status: 'ATIVO'
        }
      });
    }
    console.log('5 assinaturas criadas');
  }
}

main().catch(e => { console.error(e); process.exit(1) }).finally(async () => { await prisma.$disconnect(); });
