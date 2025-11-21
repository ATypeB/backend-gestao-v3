import { registrarPagamentoUseCase } from "../../application/usecases/RegistrarPagamentoUseCase.js";

export async function registrarPagamentoController(req, res) {
  console.log(">>> (Controller) Chegou no Faturamento:", req.body);

  try {
    console.log(">>> (Controller) Chamando UseCase...");
    const pagamento = await registrarPagamentoUseCase(req.body);

    console.log(">>> (Controller) Finalizado com sucesso!");
    res.status(201).json({
      mensagem: "Pagamento registrado e eventos emitidos",
      pagamento
    });

  } catch (err) {
    console.error(">>> ERRO no controller:", err);
    res.status(500).json({ erro: err.message });
  }
}
