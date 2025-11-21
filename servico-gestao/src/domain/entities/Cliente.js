export class Cliente {
  constructor({ id = null, nome = "", email = "" } = {}) {
    this.id = id;
    this.nome = nome;
    this.email = email;
  }

  isValid() {
    if (!this.nome || typeof this.nome !== "string") return false;
    if (!this.email || typeof this.email !== "string") return false;

    const re = /\S+@\S+\.\S+/;
    return re.test(this.email);
  }

  toPlain() {
    return {
      id: this.id,
      nome: this.nome,
      email: this.email
    };
  }
}
