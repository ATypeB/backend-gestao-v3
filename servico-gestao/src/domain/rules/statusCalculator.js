
export function computeAssinaturaStatus(assinatura) {
  if (!assinatura) return "INADIMPLENTE";
  if (assinatura.status === "CANCELADO") return "CANCELADO";

  const ult = assinatura.dataUltimoPagamento;
  if (!ult) return "INADIMPLENTE";

  const now = new Date();
  const last = new Date(ult);
  const diffMs = now - last;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  // Janela de 31 dias para considerar assinatura ativa
  if (diffDays <= 31) return "ATIVO";
  return "INADIMPLENTE";
}
