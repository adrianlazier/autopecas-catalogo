export interface VeiculoDisponivel {
  id: string;
  marca: string;
  modelo: string;
  motor: string;
  valvulas: string;
  combustivel: string;
  ano_min: number;
  ano_max: number;
}

export interface VeiculoSelecionado {
  veiculoId: string;
  marca: string;
  modelo: string;
  motor: string;
  valvulas: string;
  ano: number;
}