export interface PecaResumo {
  id: string;
  nome: string;
  codigo_fabricante: string;
  preco: string;
  marca: string;
  categoria: string;
  foto_capa: string | null;
  tipo_correspondencia?: 'DIRETA' | 'CONVERSAO';
  codigo_equivalente?: string | null;
  marca_equivalente?: string | null;
}