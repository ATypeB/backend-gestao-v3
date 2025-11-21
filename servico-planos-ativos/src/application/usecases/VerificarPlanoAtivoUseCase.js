import { cache } from "../../infrastructure/cache/cache.js";
import { GestaoHttpService } from "../../infrastructure/http/GestaoHttpService.js";

export async function VerificarPlanoAtivoUseCase(codAss) {
  const cacheKey = String(codAss); // padronizado com o subscriber

  // 1. Verificar cache
  if (cache.has(cacheKey)) {
    return { ativo: cache.get(cacheKey) };
  }

  // 2. Consultar o Serviço de Gestão
  const assinatura = await GestaoHttpService.buscarAssinaturaPorId(codAss);

  if (!assinatura) {
    cache.set(cacheKey, false);
    return { ativo: false };
  }

  // 3. Verificar se a assinatura está ativa
  const ativa = assinatura.status?.toUpperCase() === "ATIVO";

  // 4. Armazenar no cache
  cache.set(cacheKey, ativa);

  return { ativo: ativa };
}
