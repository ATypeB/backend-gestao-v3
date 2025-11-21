import amqp from "amqplib";
import { AssinaturaRepositoryPrisma } from "../prisma/AssinaturaRepositoryPrisma.js";
import { computeAssinaturaStatus } from "../../domain/rules/statusCalculator.js";

const RABBITMQ_URL = process.env.RABBITMQ_URL || "amqp://localhost";

export async function startGestaoSubscriber() {
  try {
    const conn = await amqp.connect(RABBITMQ_URL);
    const ch = await conn.createChannel();
    const queue = "pagamento-event";

    await ch.assertQueue(queue, { durable: true });
    console.log("[Gestao] Subscriber ativo e aguardando eventos...");

    ch.consume(queue, async (msg) => {
      if (!msg) return;

      try {
        const evento = JSON.parse(msg.content.toString());

        if (evento.tipo === "PagamentoPlanoServicoGestao") {
          const codAss = Number(evento.dados.codAss);
          const dataPagamento = new Date(evento.dados.data);

          const assinatura = await AssinaturaRepositoryPrisma.findById(codAss);
          if (!assinatura) {
            console.warn(`[Gestao] Assinatura ${codAss} não encontrada.`);
            ch.ack(msg);
            return;
          }

          const novoStatus = computeAssinaturaStatus({
            ...assinatura,
            dataUltimoPagamento: dataPagamento
          });

          await AssinaturaRepositoryPrisma.update(codAss, {
            dataUltimoPagamento: dataPagamento,
            status: novoStatus
          });

          console.log(`[Gestao] Assinatura ${codAss} atualizada → ${novoStatus}`);
        }

        ch.ack(msg);
      } catch (err) {
        console.error("[Gestao] Erro:", err);
        ch.nack(msg, false, false);
      }
    });
  } catch (err) {
    console.error("[Gestao] Erro ao conectar RabbitMQ:", err);
  }
}
