export function validarPagamento({ dia, mes, ano, codAss, valorPago }) {
  if (!dia || !mes || !ano || !codAss || valorPago === undefined) {
    throw new Error("Dados obrigatórios ausentes no pagamento");
  }
}
