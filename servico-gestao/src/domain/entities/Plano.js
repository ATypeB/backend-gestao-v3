export class Plano {
  constructor({ id = null, nome = "", custoMensal = 0.0, data = null, descricao = "" } = {}) {
    this.id = id;
    this.nome = nome;
    this.custoMensal = Number(custoMensal) || 0.0;
    this.data = data ? new Date(data) : new Date();
    this.descricao = descricao;
  }

  isValid() {
    if (!this.nome || typeof this.nome !== "string") return false;
    if (isNaN(this.custoMensal)) return false;
    return true;
  }

  toPlain() {
    return {
      id: this.id,
      nome: this.nome,
      custoMensal: this.custoMensal,
      data: this.data ? this.data.toISOString() : null,
      descricao: this.descricao
    };
  }
}
