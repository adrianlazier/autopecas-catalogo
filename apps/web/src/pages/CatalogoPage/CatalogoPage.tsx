import { useEffect, useState } from 'react';
import { CardPeca } from '../../components/CardPeca/CardPeca';
import { Header } from '../../components/Header/Header';
import { listarPecas } from '../../services/pecasService';
import type { PecaResumo } from '../../types/peca';
import styles from './CatalogoPage.module.css';

export function CatalogoPage() {
  const [pecas, setPecas] = useState<PecaResumo[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    async function carregar() {
      try {
        const dados = await listarPecas();
        setPecas(dados);
      } catch (err) {
        setErro(err instanceof Error ? err.message : 'Erro ao carregar catálogo');
      } finally {
        setCarregando(false);
      }
    }

    carregar();
  }, []);

  return (
    <div className={styles.container}>
      <Header
        titulo="Catálogo de Autopeças"
        subtitulo="Peças de manutenção preventiva"
      />

      {carregando && <p>Carregando peças...</p>}
      {erro && <p className={styles.erro}>Erro: {erro}</p>}

      <main className={styles.grid}>
        {pecas.map((peca) => (
          <CardPeca key={peca.id} peca={peca} />
        ))}
      </main>
    </div>
  );
}