import { apiGet } from './api';
import type { VeiculoDisponivel } from '../types/veiculo';

export function listarVeiculos(): Promise<VeiculoDisponivel[]> {
  return apiGet<VeiculoDisponivel[]>('/veiculos');
}