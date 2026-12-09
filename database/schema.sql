BEGIN;

CREATE OR REPLACE FUNCTION fn_atualizar_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TABLE usuarios (
    id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome             VARCHAR(120) NOT NULL,
    email            VARCHAR(255) NOT NULL,
    telefone         VARCHAR(20),
    senha_hash       TEXT NOT NULL,
    role             VARCHAR(20) NOT NULL DEFAULT 'CLIENTE',
    ativo            BOOLEAN NOT NULL DEFAULT TRUE,
    email_verificado BOOLEAN NOT NULL DEFAULT FALSE,
    created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT chk_usuarios_role
        CHECK (role IN ('ADMIN', 'ATENDENTE', 'CLIENTE')),
    CONSTRAINT chk_usuarios_email_format
        CHECK (email = LOWER(TRIM(email)) AND POSITION('@' IN email) > 1),
    CONSTRAINT chk_usuarios_nome_nao_vazio
        CHECK (LENGTH(TRIM(nome)) >= 2)
);

CREATE UNIQUE INDEX uq_usuarios_email_lower
    ON usuarios (LOWER(email));

CREATE TRIGGER trg_usuarios_updated_at
    BEFORE UPDATE ON usuarios
    FOR EACH ROW
    EXECUTE FUNCTION fn_atualizar_updated_at();

CREATE TABLE categorias (
    id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome       VARCHAR(100) NOT NULL,
    slug       VARCHAR(120) NOT NULL,
    imagem_url TEXT,

    CONSTRAINT uq_categorias_slug UNIQUE (slug),
    CONSTRAINT chk_categorias_slug_format
        CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

CREATE UNIQUE INDEX uq_categorias_nome_lower
    ON categorias (LOWER(TRIM(nome)));

CREATE TABLE marcas (
    id   BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,

    CONSTRAINT chk_marcas_nome_nao_vazio
        CHECK (LENGTH(TRIM(nome)) >= 1)
);

CREATE UNIQUE INDEX uq_marcas_nome_lower
    ON marcas (LOWER(TRIM(nome)));

CREATE TABLE pecas (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    categoria_id       BIGINT NOT NULL,
    marca_id           BIGINT NOT NULL,
    atualizado_por     UUID,
    sku_erp            VARCHAR(60),
    nome               VARCHAR(200) NOT NULL,
    codigo_fabricante  VARCHAR(80) NOT NULL,
    codigo_normalizado VARCHAR(80) NOT NULL,
    preco              NUMERIC(10, 2) NOT NULL,
    medidas            TEXT,
    descricao          TEXT,
    garantia           VARCHAR(100),
    ativo              BOOLEAN NOT NULL DEFAULT TRUE,
    created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    -- Chaves estrangeiras com políticas seguras de exclusão
    CONSTRAINT fk_pecas_categoria
        FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE RESTRICT,
    CONSTRAINT fk_pecas_marca
        FOREIGN KEY (marca_id) REFERENCES marcas(id) ON DELETE RESTRICT,
    CONSTRAINT fk_pecas_atualizado_por
        FOREIGN KEY (atualizado_por) REFERENCES usuarios(id) ON DELETE SET NULL,

    -- Integridade de domínio e unicidade
    CONSTRAINT uq_pecas_marca_codigo
        UNIQUE (marca_id, codigo_normalizado),
    CONSTRAINT chk_pecas_preco_nao_negativo
        CHECK (preco >= 0),
    CONSTRAINT chk_pecas_codigo_normalizado
        CHECK (codigo_normalizado ~ '^[A-Z0-9]+$')
);

-- Garante unicidade do código interno do Syscomp apenas quando preenchido
CREATE UNIQUE INDEX uq_pecas_sku_erp
    ON pecas (sku_erp)
    WHERE sku_erp IS NOT NULL;

-- Índices de busca e comparação de preços (Vitrine)
CREATE INDEX idx_pecas_codigo_normalizado
    ON pecas (codigo_normalizado);

CREATE INDEX idx_pecas_categoria_ativa_preco
    ON pecas (categoria_id, preco)
    WHERE ativo = TRUE;

CREATE INDEX idx_pecas_marca_id
    ON pecas (marca_id);

CREATE TRIGGER trg_pecas_updated_at
    BEFORE UPDATE ON pecas
    FOR EACH ROW
    EXECUTE FUNCTION fn_atualizar_updated_at();

CREATE TABLE peca_fotos (
    id        BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    peca_id   BIGINT NOT NULL,
    url       TEXT NOT NULL,
    ordem     INTEGER NOT NULL DEFAULT 0,
    principal BOOLEAN NOT NULL DEFAULT FALSE,

    CONSTRAINT fk_peca_fotos_peca
        FOREIGN KEY (peca_id) REFERENCES pecas(id) ON DELETE CASCADE,
    CONSTRAINT chk_peca_fotos_ordem_positiva
        CHECK (ordem >= 0)
);

-- Índice único parcial: impede que uma peça tenha duas fotos marcadas como capa
CREATE UNIQUE INDEX uq_peca_fotos_uma_principal
    ON peca_fotos (peca_id)
    WHERE principal = TRUE;

CREATE INDEX idx_peca_fotos_peca_ordem
    ON peca_fotos (peca_id, ordem);

CREATE TABLE codigos_conversao (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    peca_id            BIGINT NOT NULL,
    marca_referencia   VARCHAR(100) NOT NULL,
    codigo             VARCHAR(80) NOT NULL,
    codigo_normalizado VARCHAR(80) NOT NULL,

    CONSTRAINT fk_conversao_peca
        FOREIGN KEY (peca_id) REFERENCES pecas(id) ON DELETE CASCADE,
    CONSTRAINT uq_conversao_peca_marca_codigo
        UNIQUE (peca_id, marca_referencia, codigo_normalizado),
    CONSTRAINT chk_conversao_codigo_normalizado
        CHECK (codigo_normalizado ~ '^[A-Z0-9]+$')
);

-- Índice principal para busca cruzada de códigos (RF03 / US02)
CREATE INDEX idx_conversao_codigo_normalizado
    ON codigos_conversao (codigo_normalizado);

CREATE INDEX idx_conversao_peca_id
    ON codigos_conversao (peca_id);

CREATE TABLE veiculos (
    id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    marca       VARCHAR(80) NOT NULL,
    modelo      VARCHAR(120) NOT NULL,
    motor       VARCHAR(40) NOT NULL,
    valvulas    VARCHAR(20) NOT NULL,
    combustivel VARCHAR(40) NOT NULL DEFAULT 'Flex'
);

CREATE UNIQUE INDEX uq_veiculos_identidade
    ON veiculos (
        LOWER(TRIM(marca)),
        LOWER(TRIM(modelo)),
        LOWER(TRIM(motor)),
        LOWER(TRIM(valvulas)),
        LOWER(TRIM(combustivel))
    );

-- Acelera o filtro em cascata da vitrine (Marca -> Modelo -> Motor -> Válvulas)
CREATE INDEX idx_veiculos_filtro_cascata
    ON veiculos (marca, modelo, motor, valvulas);

CREATE TABLE peca_aplicacoes (
    id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    peca_id    BIGINT NOT NULL,
    veiculo_id BIGINT NOT NULL,
    ano_inicio SMALLINT NOT NULL,
    ano_fim    SMALLINT NOT NULL,
    observacao VARCHAR(255),

    CONSTRAINT fk_aplicacoes_peca
        FOREIGN KEY (peca_id) REFERENCES pecas(id) ON DELETE CASCADE,
    CONSTRAINT fk_aplicacoes_veiculo
        FOREIGN KEY (veiculo_id) REFERENCES veiculos(id) ON DELETE RESTRICT,
    CONSTRAINT uq_peca_aplicacao
        UNIQUE (peca_id, veiculo_id, ano_inicio, ano_fim),
    CONSTRAINT chk_aplicacoes_ano_inicio
        CHECK (ano_inicio BETWEEN 1950 AND 2100),
    CONSTRAINT chk_aplicacoes_ano_fim
        CHECK (ano_fim BETWEEN 1950 AND 2100),
    CONSTRAINT chk_aplicacoes_intervalo_valido
        CHECK (ano_fim >= ano_inicio)
);

-- Acelera a consulta "quais peças servem no veículo X no ano Y?"
CREATE INDEX idx_aplicacoes_veiculo_anos
    ON peca_aplicacoes (veiculo_id, ano_inicio, ano_fim);

CREATE INDEX idx_aplicacoes_peca_id
    ON peca_aplicacoes (peca_id);

COMMIT;