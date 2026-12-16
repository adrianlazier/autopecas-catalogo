import { useEffect, useState } from 'react';
import { CardPeca } from '../../components/CardPeca/CardPeca';
import { FiltroVeiculo } from '../../components/FiltroVeiculo/FiltroVeiculo';
import { Header } from '../../components/Header/Header';
import { listarPecas } from '../../services/pecasService';
import { listarVeiculos } from '../../services/veiculosService';
import type { PecaResumo } from '../../types/peca';
import type {
  VeiculoDisponivel,
  VeiculoSelecionado,
} from '../../types/veiculo';
import styles from './CatalogoPage.module.css';

const STORAGE_KEY = 'autopecas:veiculo_selecionado';

function lerVeiculoDaSessao(): VeiculoSelecionado | null {
  try {
    const salvo = sessionStorage.getItem(STORAGE_KEY);
    return salvo ? (JSON.parse(salvo) as VeiculoSelecionado) : null;
  } catch {
    return null;
  }
}

export function CatalogoPage() {
  const [veiculos, setVeiculos] = useState<VeiculoDisponivel[]>([]);
  const [veiculoSelecionado, setVeiculoSelecionado] =
    useState<VeiculoSelecionado | null>(lerVeiculoDaSessao);

  const [pecas, setPecas] = useState<PecaResumo[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  // Efeito 1: Carrega a lista de veículos uma única vez ao abrir a página
  useEffect(() => {
    listarVeiculos()
      .then(setVeiculos)
      .catch((err) => console.error('Erro ao carregar veículos:', err));
  }, []);

  // Efeito 2: Roda sempre que o veículo selecionado mudar (ou ao abrir a página)
  useEffect(() => {
    async function carregarPecas() {
      setCarregando(true);
      setErro(null);

      try {
        const dados = veiculoSelecionado
          ? await listarPecas({
              veiculoId: veiculoSelecionado.veiculoId,
              ano: veiculoSelecionado.ano,
            })
          : await listarPecas();

        setPecas(dados);
      } catch (err) {
        setErro(err instanceof Error ? err.message : 'Erro ao carregar catálogo');
      } finally {
        setCarregando(false);
      }
    }

    carregarPecas();
  }, [veiculoSelecionado]);

  function handleSelecionarVeiculo(veiculo: VeiculoSelecionado) {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(veiculo));
    setVeiculoSelecionado(veiculo);
  }

  function handleLimparVeiculo() {
    sessionStorage.removeItem(STORAGE_KEY);
    setVeiculoSelecionado(null);
  }

  return (
    <div className={styles.container}>
      <Header
        titulo="Catálogo de Autopeças"
        subtitulo="Peças de manutenção preventiva"
      />

      <FiltroVeiculo
        veiculos={veiculos}
        selecionado={veiculoSelecionado}
        onSelecionar={handleSelecionarVeiculo}
        onLimpar={handleLimparVeiculo}
      />

      {carregando && <p>Carregando peças...</p>}
      {erro && <p className={styles.erro}>Erro: {erro}</p>}

      {!carregando && !erro && pecas.length === 0 && (
        <p>Nenhuma peça encontrada para este veículo.</p>
      )}

      <main className={styles.grid}>
        {pecas.map((peca) => (
          <CardPeca key={peca.id} peca={peca} />
        ))}
      </main>
    </div>
  );
}