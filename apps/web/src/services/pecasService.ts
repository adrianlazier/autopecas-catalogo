import { apiGet } from './api';
import type { PecaResumo } from '../types/peca';

interface FiltroPecas {
  veiculoId: string;
  ano: number;
}

export function listarPecas(filtro?: FiltroPecas): Promise<PecaResumo[]> {
  if (!filtro) {
    return apiGet<PecaResumo[]>('/pecas');
  }

  const params = new URLSearchParams({
    veiculoId: filtro.veiculoId,
    ano: String(filtro.ano),
  });

  return apiGet<PecaResumo[]>(`/pecas?${params.toString()}`);
}