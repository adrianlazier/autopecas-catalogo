import { apiGet } from './api';
import type { PecaResumo } from '../types/peca';

interface FiltroPecas {
  veiculoId?: string;
  ano?: number;
  codigo?: string;
  categoria?: string;
}

export function listarPecas(filtro?: FiltroPecas): Promise<PecaResumo[]> {
  if (!filtro) {
    return apiGet<PecaResumo[]>('/pecas');
  }

  const params = new URLSearchParams();

  if (filtro.codigo) {
    params.set('codigo', filtro.codigo);
  } else {
    if (filtro.veiculoId && filtro.ano) {
      params.set('veiculoId', filtro.veiculoId);
      params.set('ano', String(filtro.ano));
    }

    if (filtro.categoria) {
      params.set('categoria', filtro.categoria);
    }
  }

  const query = params.toString();
  return apiGet<PecaResumo[]>(query ? `/pecas?${query}` : '/pecas');
}