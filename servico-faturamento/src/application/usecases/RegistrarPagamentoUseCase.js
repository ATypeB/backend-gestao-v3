import { Pagamento } from "../../domain/entities/Pagamento.js";
import { validarPagamento } from "../../domain/rules/validarPagamento.js";
import { PagamentoRepositoryPrisma } from "../../infrastructure/prisma/PagamentoRepositoryPrisma.js";
import { publishEvent } from "../../infrastructure/events/publisher.js";

export async function registrarPagamentoUseCase(dados) {
  console.log(">>> [UseCase] Etapa 1: Validando dados:", dados);
  validarPagamento(dados);

  const { dia, mes, ano, codAss, valorPago } = dados;
  const dataPagamento = new Date(ano, mes - 1, dia);
console.log(">>> [UseCase] Etapa 2: Data formada:", dataPagamento);


  const pagamento = new Pagamento({
    codAss,
    valorPago,
    dataPagamento
  });

  console.log(">>> [UseCase] Etapa 3: Entidade Pagamento criada:", pagamento);

  // grava no banco
  const criado = await PagamentoRepositoryPrisma.create(pagamento);

  console.log(">>> [UseCase] Etapa 4: Pagamento salvo no banco:", criado);

  // dispara eventos
 const eventoGestao = {
    tipo: "PagamentoPlanoServicoGestao",
    dados: {
      codAss,
      valorPago,
      data: dataPagamento.toISOString()
    }
  };

  console.log(">>> [UseCase] Etapa 5: Enviando evento para Gestão");
  await publishEvent(eventoGestao);

  const eventoPlanosAtivos = {
    tipo: "PagamentoPlanoServicoPlanosAtivos",
    dados: {
      codAss,
      valorPago,
      data: dataPagamento.toISOString()
    }
  };

  console.log(">>> [UseCase] Etapa 6: Enviando evento para Planos Ativos");
  await publishEvent(eventoPlanosAtivos);

  console.log(">>> [UseCase] Etapa 7: Fluxo finalizado com sucesso");

  return criado;
}
