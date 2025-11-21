import axios from "axios";
import { env } from "../../config/env.js";

export const GestaoHttpService = {
  async buscarAssinaturaPorId(codAss) {
    try {
      const url = `${env.GESTAO_URL}/gerenciaplanos/assinatura/${codAss}`;
      const response = await axios.get(url);
      return response.data;
    } catch (err) {
      console.error("Erro ao consultar serviço de gestão:", err.message);
      return null; // usecase vai interpretar assinatura inexistente
    }
  }
};
