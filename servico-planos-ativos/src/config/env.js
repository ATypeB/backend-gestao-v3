export const env = {
  // Porta do serviço Planos Ativos
  PORT: process.env.PORT || 3002,

  // URL base do serviço de Gestão
  GESTAO_URL: process.env.GESTAO_URL || "http://localhost:3000",

  // Conexão com o RabbitMQ
  RABBIT_URL: process.env.RABBITMQ_URL || "amqp://localhost",

  // Nome da fila que o serviço de Faturamento publica eventos
  RABBIT_FILA_PAGAMENTO: "pagamento-event"
};
