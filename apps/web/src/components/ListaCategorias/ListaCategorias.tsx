import type { CategoriaDisponivel } from '../../types/categoria';
import styles from './ListaCategorias.module.css';

interface ListaCategoriasProps {
  categorias: CategoriaDisponivel[];
  categoriaAtiva: string | null;
  onSelecionar: (slug: string | null) => void;
}

export function ListaCategorias({
  categorias,
  categoriaAtiva,
  onSelecionar,
}: ListaCategoriasProps) {
  if (categorias.length === 0) {
    return null;
  }

  function handleClick(slug: string) {
    // Clicar novamente na categoria já ativa limpa o filtro
    onSelecionar(slug === categoriaAtiva ? null : slug);
  }

  return (
    <section
      className={styles.wrapper}
      aria-label="Navegar por categorias de manutenção preventiva"
    >
      <div className={styles.topo}>
        <h2 className={styles.titulo}>Manutenção Preventiva</h2>

        {categoriaAtiva && (
          <button
            type="button"
            className={styles.botaoLimpar}
            onClick={() => onSelecionar(null)}
          >
            Ver todas
          </button>
        )}
      </div>

      <div className={styles.lista}>
        {categorias.map((categoria) => {
          const ativa = categoria.slug === categoriaAtiva;

          return (
            <button
              key={categoria.id}
              type="button"
              aria-pressed={ativa}
              className={`${styles.card} ${ativa ? styles.cardAtivo : ''}`}
              onClick={() => handleClick(categoria.slug)}
            >
              {categoria.imagem_url && (
                <img
                  src={categoria.imagem_url}
                  alt={categoria.nome}
                  className={styles.imagem}
                />
              )}
              <span className={styles.nome}>{categoria.nome}</span>
              <span className={styles.contador}>
                {categoria.total_pecas}{' '}
                {categoria.total_pecas === 1 ? 'peça' : 'peças'}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}