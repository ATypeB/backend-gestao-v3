import amqp from "amqplib";

const RABBITMQ_URL = process.env.RABBITMQ_URL || "amqp://localhost";
const QUEUE = "pagamento-event";

let connection = null;
let channel = null;

export async function connect() {
  try {
    connection = await amqp.connect(RABBITMQ_URL);

    connection.on("close", () => {
      console.error("[Faturamento] Conexão com RabbitMQ fechada. Tentando reconectar...");
      connection = null;
      channel = null;
    });

    connection.on("error", (err) => {
      console.error("[Faturamento] Erro na conexão do RabbitMQ:", err);
      connection = null;
      channel = null;
    });

    channel = await connection.createConfirmChannel();
    await channel.assertQueue(QUEUE, { durable: true });

    console.log("[Faturamento] Conexão e canal estabelecidos com RabbitMQ");
  } catch (err) {
    console.error("[Faturamento] Falha ao conectar no RabbitMQ:", err);
    setTimeout(connect, 2000); // tenta reconectar automaticamente
  }
}

async function getChannel() {
  if (!connection || !channel) {
    await connect();
  }
  return channel;
}

export async function publishEvent(event) {
  try {
    const ch = await getChannel();
    const msg = Buffer.from(JSON.stringify(event));

    ch.sendToQueue(QUEUE, msg, { persistent: true }, (err, ok) => {
      if (err) {
        console.error("[Faturamento] Erro ao publicar evento:", err);
      } else {
        console.log(`[Faturamento] Evento publicado: ${event.tipo}`);
      }
    });

  } catch (err) {
    console.error("[Faturamento] Erro geral ao publicar evento:", err);
    connection = null;
    channel = null;
  }
}

export default { publishEvent };
