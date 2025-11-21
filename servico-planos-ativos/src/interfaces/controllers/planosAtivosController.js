import { VerificarPlanoAtivoUseCase } from "../../application/usecases/VerificarPlanoAtivoUseCase.js";

export async function verificarPlanoAtivo(req, res) {
  const codAss = Number(req.params.codAss);

  try {
    const resultado = await VerificarPlanoAtivoUseCase(codAss);
    return res.json(resultado);
  } catch (err) {
    console.error("[PlanosAtivos] Erro no controller:", err);
    return res.status(500).json({ erro: err.message });
  }
}
