import amqp from "amqplib";
import { cache } from "../cache/cache.js";
import { env } from "../../config/env.js";

export const PagamentoSubscriber = {
  async iniciar() {
    try {
      const connection = await amqp.connect(env.RABBIT_URL);
      const channel = await connection.createChannel();

      const fila = "pagamento-event"; 

      await channel.assertQueue(fila, { durable: true });

      console.log(`[PlanosAtivos] Subscriber ativo escutando a fila: ${fila}`);

      channel.consume(fila, (msg) => {
        if (!msg) return;

        try {
          const evento = JSON.parse(msg.content.toString());
          const { tipo, dados } = evento;

          // Filtra apenas o evento que interessa
          if (tipo !== "PagamentoPlanoServicoPlanosAtivos") {
            console.log(`[PlanosAtivos] Evento ignorado: tipo = ${tipo}`);
            channel.nack(msg, false, true);
            return;
          }

          const codAss = String(dados.codAss);

          console.log(`[PlanosAtivos] Pagamento recebido. Invalidando cache da assinatura ${codAss}`);

          // Apaga o cache relacionado à assinatura
          cache.delete(`assinatura_${codAss}`);


          console.log(`[PlanosAtivos] Cache da assinatura ${codAss} invalidado.`);

          channel.ack(msg);

        } catch (err) {
          console.error("[PlanosAtivos] Erro processando mensagem:", err);
          channel.nack(msg, false, false);
        }
      });

    } catch (err) {
      console.error("[PlanosAtivos] Erro ao iniciar RabbitMQ Subscriber:", err);
    }
  }
};
