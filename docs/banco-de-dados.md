```mermaid
erDiagram
    USUARIOS |o--o{ PECAS : atualiza
    CATEGORIAS ||--o{ PECAS : possui
    MARCAS ||--o{ PECAS : fabrica
    PECAS ||--o{ PECA_FOTOS : contem
    PECAS ||--o{ CODIGOS_CONVERSAO : equivale_a
    PECAS ||--o{ PECA_APLICACOES : aplica_se
    VEICULOS ||--o{ PECA_APLICACOES : recebe

    USUARIOS {
        uuid id PK
        varchar nome
        varchar email UK
        varchar telefone
        varchar senha_hash
        varchar role
        boolean ativo
        boolean email_verificado
        timestamp created_at
        timestamp updated_at
    }

    CATEGORIAS {
        bigint id PK
        varchar nome
        varchar slug UK
        text imagem_url
    }

    MARCAS {
        bigint id PK
        varchar nome UK
    }

    PECAS {
        bigint id PK
        bigint categoria_id FK
        bigint marca_id FK
        uuid atualizado_por FK
        varchar sku_erp UK
        varchar nome
        varchar codigo_fabricante
        varchar codigo_normalizado
        numeric preco
        text medidas
        text descricao
        varchar garantia
        boolean ativo
        timestamp created_at
        timestamp updated_at
    }

    PECA_FOTOS {
        bigint id PK
        bigint peca_id FK
        text url
        int ordem
        boolean principal
    }

    CODIGOS_CONVERSAO {
        bigint id PK
        bigint peca_id FK
        varchar marca_referencia
        varchar codigo
        varchar codigo_normalizado
    }

    VEICULOS {
        bigint id PK
        varchar marca
        varchar modelo
        varchar motor
        varchar valvulas
        varchar combustivel
    }

    PECA_APLICACOES {
        bigint id PK
        bigint peca_id FK
        bigint veiculo_id FK
        int ano_inicio
        int ano_fim
        varchar observacao
    }
```