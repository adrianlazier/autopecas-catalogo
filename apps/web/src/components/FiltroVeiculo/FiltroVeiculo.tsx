import { useState } from 'react';
import type {
  VeiculoDisponivel,
  VeiculoSelecionado,
} from '../../types/veiculo';
import styles from './FiltroVeiculo.module.css';

interface FiltroVeiculoProps {
  veiculos: VeiculoDisponivel[];
  selecionado: VeiculoSelecionado | null;
  onSelecionar: (veiculo: VeiculoSelecionado) => void;
  onLimpar: () => void;
}

export function FiltroVeiculo({
  veiculos,
  selecionado,
  onSelecionar,
  onLimpar,
}: FiltroVeiculoProps) {
  const [marca, setMarca] = useState('');
  const [modelo, setModelo] = useState('');
  const [motor, setMotor] = useState('');
  const [valvulas, setValvulas] = useState('');

  // Se já existe um veículo filtrado na sessão, mostra o banner compacto
  if (selecionado) {
    return (
      <section className={styles.wrapper} aria-label="Veículo selecionado">
        <div className={styles.bannerAtivo}>
          <p className={styles.infoAtivo}>
            <span className={styles.badge}>Compatível com</span>
            <strong>
              {selecionado.marca} {selecionado.modelo} {selecionado.motor}{' '}
              {selecionado.valvulas} ({selecionado.ano})
            </strong>
          </p>
          <button
            type="button"
            className={styles.botaoLimpar}
            onClick={() => {
              setMarca('');
              setModelo('');
              setMotor('');
              setValvulas('');
              onLimpar();
            }}
          >
            Trocar veículo
          </button>
        </div>
      </section>
    );
  }

  // Opções em cascata calculadas a partir da lista de veículos
  const marcas = Array.from(new Set(veiculos.map((v) => v.marca)));

  const modelos = Array.from(
    new Set(veiculos.filter((v) => v.marca === marca).map((v) => v.modelo)),
  );

  const motores = Array.from(
    new Set(
      veiculos
        .filter((v) => v.marca === marca && v.modelo === modelo)
        .map((v) => v.motor),
    ),
  );

  const opcoesValvulas = Array.from(
    new Set(
      veiculos
        .filter(
          (v) => v.marca === marca && v.modelo === modelo && v.motor === motor,
        )
        .map((v) => v.valvulas),
    ),
  );

  const veiculoEncontrado = veiculos.find(
    (v) =>
      v.marca === marca &&
      v.modelo === modelo &&
      v.motor === motor &&
      v.valvulas === valvulas,
  );

  // Gera a lista de anos do mais recente para o mais antigo
  const anos: number[] = [];
  if (veiculoEncontrado) {
    const inicio = Number(veiculoEncontrado.ano_min);
    const fim = Number(veiculoEncontrado.ano_max);
    for (let ano = fim; ano >= inicio; ano--) {
      anos.push(ano);
    }
  }

  function handleMarcaChange(novaMarca: string) {
    setMarca(novaMarca);
    setModelo('');
    setMotor('');
    setValvulas('');
  }

  function handleModeloChange(novoModelo: string) {
    setModelo(novoModelo);
    setMotor('');
    setValvulas('');
  }

  function handleMotorChange(novoMotor: string) {
    setMotor(novoMotor);
    setValvulas('');
  }

  function handleAnoChange(anoTexto: string) {
    if (!anoTexto || !veiculoEncontrado) return;

    onSelecionar({
      veiculoId: veiculoEncontrado.id,
      marca: veiculoEncontrado.marca,
      modelo: veiculoEncontrado.modelo,
      motor: veiculoEncontrado.motor,
      valvulas: veiculoEncontrado.valvulas,
      ano: Number(anoTexto),
    });
  }

  return (
    <section className={styles.wrapper} aria-label="Filtrar por veículo">
      <h2 className={styles.titulo}>Qual é o seu veículo?</h2>

      <div className={styles.gridSelects}>
        <div className={styles.campo}>
          <label htmlFor="select-marca">Marca</label>
          <select
            id="select-marca"
            value={marca}
            onChange={(e) => handleMarcaChange(e.target.value)}
          >
            <option value="">Selecione...</option>
            {marcas.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.campo}>
          <label htmlFor="select-modelo">Modelo</label>
          <select
            id="select-modelo"
            value={modelo}
            disabled={!marca}
            onChange={(e) => handleModeloChange(e.target.value)}
          >
            <option value="">Selecione...</option>
            {modelos.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.campo}>
          <label htmlFor="select-motor">Motor</label>
          <select
            id="select-motor"
            value={motor}
            disabled={!modelo}
            onChange={(e) => handleMotorChange(e.target.value)}
          >
            <option value="">Selecione...</option>
            {motores.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.campo}>
          <label htmlFor="select-valvulas">Válvulas</label>
          <select
            id="select-valvulas"
            value={valvulas}
            disabled={!motor}
            onChange={(e) => setValvulas(e.target.value)}
          >
            <option value="">Selecione...</option>
            {opcoesValvulas.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.campo}>
          <label htmlFor="select-ano">Ano</label>
          <select
            id="select-ano"
            value=""
            disabled={!veiculoEncontrado}
            onChange={(e) => handleAnoChange(e.target.value)}
          >
            <option value="">Selecione...</option>
            {anos.map((ano) => (
              <option key={ano} value={ano}>
                {ano}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}