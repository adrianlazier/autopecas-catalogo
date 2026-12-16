import * as pecasRepository from '../repositories/pecas.repository.js';

interface FiltrosCatalogo {
  veiculoId?: number;
  ano?: number;
}

export async function listarCatalogo(filtros: FiltrosCatalogo = {}) {
  if (filtros.veiculoId !== undefined && filtros.ano !== undefined) {
    return pecasRepository.listarPecasPorVeiculo(filtros.veiculoId, filtros.ano);
  }

  return pecasRepository.listarPecasAtivas();
}