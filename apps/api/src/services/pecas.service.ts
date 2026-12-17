import * as pecasRepository from '../repositories/pecas.repository.js';
import { normalizarCodigo } from '../utils/normalizarCodigo.js';

interface FiltrosCatalogo {
  veiculoId?: number;
  ano?: number;
  codigo?: string;
  categoria?: string;
}

export async function listarCatalogo(filtros: FiltrosCatalogo = {}) {
  if (filtros.codigo) {
    const codigoNormalizado = normalizarCodigo(filtros.codigo);
    return pecasRepository.buscarPecasPorCodigo(codigoNormalizado);
  }

  if (filtros.veiculoId !== undefined && filtros.ano !== undefined) {
    return pecasRepository.listarPecasPorVeiculo(
      filtros.veiculoId,
      filtros.ano,
      filtros.categoria,
    );
  }

  return pecasRepository.listarPecasAtivas(filtros.categoria);
}