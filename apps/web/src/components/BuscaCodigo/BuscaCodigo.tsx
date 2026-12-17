import { useState, type FormEvent } from 'react';
import styles from './BuscaCodigo.module.css';

interface BuscaCodigoProps {
  codigoAtivo: string;
  onBuscar: (codigo: string) => void;
  onLimpar: () => void;
}

export function BuscaCodigo({
  codigoAtivo,
  onBuscar,
  onLimpar,
}: BuscaCodigoProps) {
  const [texto, setTexto] = useState(codigoAtivo);

  function handleSubmit(event: FormEvent) {
    // Impede o navegador de recarregar a página inteira ao enviar o formulário
    event.preventDefault();

    const limpo = texto.trim();
    if (!limpo) {
      onLimpar();
      return;
    }

    onBuscar(limpo);
  }

  function handleLimpar() {
    setTexto('');
    onLimpar();
  }

  return (
    <section className={styles.wrapper} aria-label="Buscar por código da peça">
      <h2 className={styles.titulo}>Já sabe o código da peça?</h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          className={styles.input}
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Ex: PSL-55, 030-115-561-AN, W712/52..."
          aria-label="Código do fabricante ou OEM"
        />
        <button type="submit" className={styles.botaoBuscar}>
          Buscar código
        </button>

        {codigoAtivo && (
          <button
            type="button"
            className={styles.botaoLimpar}
            onClick={handleLimpar}
          >
            Limpar busca
          </button>
        )}
      </form>

      <p className={styles.dica}>
        Aceita código original da montadora (OEM) ou de qualquer marca equivalente.
      </p>
    </section>
  );
}