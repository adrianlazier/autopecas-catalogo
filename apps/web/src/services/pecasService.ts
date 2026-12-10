import { apiGet } from './api';
import type { PecaResumo } from '../types/peca';

export function listarPecas(): Promise<PecaResumo[]> {
  return apiGet<PecaResumo[]>('/pecas');
}