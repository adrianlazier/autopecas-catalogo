import { apiGet } from './api';
import type { CategoriaDisponivel } from '../types/categoria';

export function listarCategorias(): Promise<CategoriaDisponivel[]> {
  return apiGet<CategoriaDisponivel[]>('/categorias');
}