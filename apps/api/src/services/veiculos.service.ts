import * as veiculosRepository from '../repositories/veiculos.repository.js';

export async function listarDisponiveis() {
  return veiculosRepository.listarVeiculosComPecas();
}