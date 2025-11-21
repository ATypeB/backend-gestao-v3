export class Assinatura {
  constructor({
    id = null,
    codPlano = null,
    codCli = null,
    inicioFidelidade = null,
    fimFidelidade = null,
    dataUltimoPagamento = null,
    custoFinal = 0.0,
    descricao = "",
    status = "INADIMPLENTE"
  } = {}) {
    this.id = id;
    this.codPlano = codPlano;
    this.codCli = codCli;
    this.inicioFidelidade = inicioFidelidade ? new Date(inicioFidelidade) : null;
    this.fimFidelidade = fimFidelidade ? new Date(fimFidelidade) : null;
    this.dataUltimoPagamento = dataUltimoPagamento ? new Date(dataUltimoPagamento) : null;
    this.custoFinal = Number(custoFinal) || 0.0;
    this.descricao = descricao;
    this.status = status;
  }

  basicValidate() {
    if (!this.codPlano || !this.codCli) return false;
    if (isNaN(this.custoFinal)) return false;
    return true;
  }

  toPlain() {
    return {
      id: this.id,
      codPlano: this.codPlano,
      codCli: this.codCli,
      inicioFidelidade: this.inicioFidelidade ? this.inicioFidelidade.toISOString() : null,
      fimFidelidade: this.fimFidelidade ? this.fimFidelidade.toISOString() : null,
      dataUltimoPagamento: this.dataUltimoPagamento ? this.dataUltimoPagamento.toISOString() : null,
      custoFinal: this.custoFinal,
      descricao: this.descricao,
      status: this.status
    };
  }
}
