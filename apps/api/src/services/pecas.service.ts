import * as pecasRepository from '../repositories/pecas.repository.js';

export async function listarCatalogo() {
  return pecasRepository.listarPecasAtivas();
}