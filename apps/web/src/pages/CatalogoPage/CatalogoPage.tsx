import { useEffect, useState } from 'react';
import { BuscaCodigo } from '../../components/BuscaCodigo/BuscaCodigo';
import { CardPeca } from '../../components/CardPeca/CardPeca';
import { FiltroVeiculo } from '../../components/FiltroVeiculo/FiltroVeiculo';
import { Header } from '../../components/Header/Header';
import { ListaCategorias } from '../../components/ListaCategorias/ListaCategorias';
import { listarCategorias } from '../../services/categoriasService';
import { listarPecas } from '../../services/pecasService';
import { listarVeiculos } from '../../services/veiculosService';
import type { CategoriaDisponivel } from '../../types/categoria';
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
  const [categorias, setCategorias] = useState<CategoriaDisponivel[]>([]);

  const [veiculoSelecionado, setVeiculoSelecionado] =
    useState<VeiculoSelecionado | null>(lerVeiculoDaSessao);
  const [categoriaAtiva, setCategoriaAtiva] = useState<string | null>(null);
  const [codigoBuscado, setCodigoBuscado] = useState('');

  const [pecas, setPecas] = useState<PecaResumo[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  // Carrega veículos e categorias em paralelo uma única vez ao abrir a página
  useEffect(() => {
    listarVeiculos()
      .then(setVeiculos)
      .catch((err) => console.error('Erro ao carregar veículos:', err));

    listarCategorias()
      .then(setCategorias)
      .catch((err) => console.error('Erro ao carregar categorias:', err));
  }, []);

  // Reexecuta quando código, veículo ou categoria mudar
  useEffect(() => {
    async function carregarPecas() {
      setCarregando(true);
      setErro(null);

      try {
        let dados: PecaResumo[];

        if (codigoBuscado) {
          dados = await listarPecas({ codigo: codigoBuscado });
        } else {
          dados = await listarPecas({
            veiculoId: veiculoSelecionado?.veiculoId,
            ano: veiculoSelecionado?.ano,
            categoria: categoriaAtiva ?? undefined,
          });
        }

        setPecas(dados);
      } catch (err) {
        setErro(err instanceof Error ? err.message : 'Erro ao carregar catálogo');
      } finally {
        setCarregando(false);
      }
    }

    carregarPecas();
  }, [codigoBuscado, veiculoSelecionado, categoriaAtiva]);

  function handleBuscarCodigo(codigo: string) {
    setCategoriaAtiva(null);
    setCodigoBuscado(codigo);
  }

  function handleSelecionarCategoria(slug: string | null) {
    setCodigoBuscado('');
    setCategoriaAtiva(slug);
  }

  function handleSelecionarVeiculo(veiculo: VeiculoSelecionado) {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(veiculo));
    setCodigoBuscado('');
    setVeiculoSelecionado(veiculo);
  }

  function handleLimparVeiculo() {
    sessionStorage.removeItem(STORAGE_KEY);
    setVeiculoSelecionado(null);
  }

  const nomeCategoriaAtiva = categorias.find(
    (c) => c.slug === categoriaAtiva,
  )?.nome;

  return (
    <div className={styles.container}>
      <Header
        titulo="Catálogo de Autopeças"
        subtitulo="Peças de manutenção preventiva"
      />

      <BuscaCodigo
        codigoAtivo={codigoBuscado}
        onBuscar={handleBuscarCodigo}
        onLimpar={() => setCodigoBuscado('')}
      />

      <FiltroVeiculo
        veiculos={veiculos}
        selecionado={veiculoSelecionado}
        onSelecionar={handleSelecionarVeiculo}
        onLimpar={handleLimparVeiculo}
      />

      <ListaCategorias
        categorias={categorias}
        categoriaAtiva={categoriaAtiva}
        onSelecionar={handleSelecionarCategoria}
      />

      {codigoBuscado && !carregando && !erro && (
        <p className={styles.statusBusca}>
          Mostrando {pecas.length} resultado(s) para o código{' '}
          <strong>{codigoBuscado}</strong> (ordenados por menor preço).
        </p>
      )}

      {!codigoBuscado && nomeCategoriaAtiva && !carregando && !erro && (
        <p className={styles.statusBusca}>
          Categoria: <strong>{nomeCategoriaAtiva}</strong> ({pecas.length}{' '}
          {pecas.length === 1 ? 'peça' : 'peças'}).
        </p>
      )}

      {carregando && <p>Carregando peças...</p>}
      {erro && <p className={styles.erro}>Erro: {erro}</p>}

      {!carregando && !erro && pecas.length === 0 && (
        <p>
          {codigoBuscado
            ? `Nenhuma peça encontrada para o código "${codigoBuscado}".`
            : 'Nenhuma peça encontrada para os filtros selecionados.'}
        </p>
      )}

      <main className={styles.grid}>
        {pecas.map((peca) => (
          <CardPeca key={peca.id} peca={peca} />
        ))}
      </main>
    </div>
  );
}