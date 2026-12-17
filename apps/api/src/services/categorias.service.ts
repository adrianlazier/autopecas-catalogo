import * as categoriasRepository from '../repositories/categorias.repository.js';

export async function listarDisponiveis() {
  return categoriasRepository.listarCategoriasComPecas();
}