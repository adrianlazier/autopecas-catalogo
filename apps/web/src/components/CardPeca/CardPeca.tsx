import type { PecaResumo } from '../../types/peca';
import { formatarPreco } from '../../utils/format';
import styles from './CardPeca.module.css';

interface CardPecaProps {
  peca: PecaResumo;
}

export function CardPeca({ peca }: CardPecaProps) {
  return (
    <article className={styles.card}>
      {peca.foto_capa && (
        <img
          src={peca.foto_capa}
          alt={peca.nome}
          className={styles.imagem}
        />
      )}

      {peca.tipo_correspondencia === 'DIRETA' && (
        <span className={styles.seloDireta}>Código exato</span>
      )}

      {peca.tipo_correspondencia === 'CONVERSAO' && (
        <span className={styles.seloConversao}>
          Equivalente a {peca.marca_equivalente} {peca.codigo_equivalente}
        </span>
      )}

      <span className={styles.categoria}>{peca.categoria}</span>
      <h2 className={styles.nome}>{peca.nome}</h2>
      <p className={styles.meta}>
        {peca.marca} • Cód: <strong>{peca.codigo_fabricante}</strong>
      </p>
      <p className={styles.preco}>{formatarPreco(peca.preco)}</p>
    </article>
  );
}