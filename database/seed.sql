-- ============================================================================
-- SEED DE DESENVOLVIMENTO: Catálogo Digital de Autopeças
-- Contém dados reais de manutenção preventiva para testar:
-- 1) Filtro por veículo/ano (US01)
-- 2) Busca por código e conversão OEM/concorrente (US02)
-- 3) Comparação de marcas e preços (US05)
-- 4) Peça inativa oculta na vitrine (US09 / RN05)
-- ============================================================================

BEGIN;

-- ============================================================================
-- 1. USUÁRIO ADMIN DE TESTE
-- ============================================================================
INSERT INTO usuarios (nome, email, telefone, senha_hash, role, ativo, email_verificado)
VALUES (
    'Administradora Loja',
    'admin@autopecas.local',
    '41999990000',
    '$2b$10$DEVONLYPLACEHOLDERHASH000000000000000000000000000000',
    'ADMIN',
    TRUE,
    TRUE
)
ON CONFLICT DO NOTHING;

-- ============================================================================
-- 2. CATEGORIAS DE MANUTENÇÃO PREVENTIVA
-- ============================================================================
INSERT INTO categorias (nome, slug, imagem_url) VALUES
    ('Filtro de Óleo',        'filtro-de-oleo',        'https://placehold.co/400x400/1e293b/ffffff?text=Filtro+de+Oleo'),
    ('Filtro de Ar',          'filtro-de-ar',          'https://placehold.co/400x400/1e293b/ffffff?text=Filtro+de+Ar'),
    ('Filtro de Combustível', 'filtro-de-combustivel', 'https://placehold.co/400x400/1e293b/ffffff?text=Filtro+Combustivel'),
    ('Filtro de Cabine',      'filtro-de-cabine',      'https://placehold.co/400x400/1e293b/ffffff?text=Filtro+de+Cabine'),
    ('Pastilha de Freio',     'pastilha-de-freio',     'https://placehold.co/400x400/1e293b/ffffff?text=Pastilha+de+Freio'),
    ('Disco de Freio',        'disco-de-freio',        'https://placehold.co/400x400/1e293b/ffffff?text=Disco+de+Freio'),
    ('Velas e Cabos',         'velas-e-cabos',         'https://placehold.co/400x400/1e293b/ffffff?text=Velas+e+Cabos'),
    ('Correias e Tensores',   'correias-e-tensores',   'https://placehold.co/400x400/1e293b/ffffff?text=Correias'),
    ('Óleos e Fluidos',       'oleos-e-fluidos',       'https://placehold.co/400x400/1e293b/ffffff?text=Oleos+e+Fluidos')
ON CONFLICT (slug) DO NOTHING;

-- ============================================================================
-- 3. MARCAS / FABRICANTES
-- ============================================================================
INSERT INTO marcas (nome) VALUES
    ('Tecfil'),
    ('Mann-Filter'),
    ('Bosch'),
    ('Cobreq'),
    ('Fras-le'),
    ('NGK'),
    ('Gates'),
    ('Mobil')
ON CONFLICT DO NOTHING;

-- ============================================================================
-- 4. VEÍCULOS POPULARES
-- ============================================================================
INSERT INTO veiculos (marca, modelo, motor, valvulas, combustivel) VALUES
    ('Volkswagen', 'Gol',    '1.0', '8V', 'Flex'),
    ('Volkswagen', 'Fox',    '1.0', '8V', 'Flex'),
    ('Chevrolet',  'Onix',   '1.0', '8V', 'Flex'),
    ('Chevrolet',  'Prisma', '1.4', '8V', 'Flex'),
    ('Fiat',       'Palio',  '1.0', '8V', 'Flex')
ON CONFLICT DO NOTHING;

-- ============================================================================
-- 5. PEÇAS (Incluindo equivalentes de marcas diferentes para comparação)
-- ============================================================================

-- 5.1. Três Filtros de Óleo equivalentes para VW Gol/Fox 1.0 8V (testa US05)
INSERT INTO pecas (
    categoria_id, marca_id, atualizado_por, sku_erp, nome,
    codigo_fabricante, codigo_normalizado, preco, medidas, descricao, garantia, ativo
)
VALUES
(
    (SELECT id FROM categorias WHERE slug = 'filtro-de-oleo'),
    (SELECT id FROM marcas WHERE nome = 'Tecfil'),
    (SELECT id FROM usuarios WHERE email = 'admin@autopecas.local'),
    'SYS-1001',
    'Filtro de Óleo Blindado Tecfil PSL55',
    'PSL-55', 'PSL55', 28.90,
    'Altura: 85mm | Diâmetro Externo: 76mm | Rosca: 3/4-16 UNF',
    'Filtro de óleo blindado com válvula antirretorno para motores VW EA111.',
    '3 meses', TRUE
),
(
    (SELECT id FROM categorias WHERE slug = 'filtro-de-oleo'),
    (SELECT id FROM marcas WHERE nome = 'Mann-Filter'),
    (SELECT id FROM usuarios WHERE email = 'admin@autopecas.local'),
    'SYS-1002',
    'Filtro de Óleo Mann-Filter W712/52',
    'W 712/52', 'W71252', 39.50,
    'Altura: 86mm | Diâmetro Externo: 76mm | Rosca: 3/4-16 UNF',
    'Linha original de reposição com alta capacidade de retenção de partículas.',
    '6 meses', TRUE
),
(
    (SELECT id FROM categorias WHERE slug = 'filtro-de-oleo'),
    (SELECT id FROM marcas WHERE nome = 'Bosch'),
    (SELECT id FROM usuarios WHERE email = 'admin@autopecas.local'),
    'SYS-1003',
    'Filtro de Óleo Bosch OB0021',
    '0 986 B00 021', '0986B00021', 34.00,
    'Altura: 85mm | Diâmetro Externo: 76mm | Rosca: 3/4-16 UNF',
    'Filtro de óleo blindado de alta durabilidade para linha Volkswagen.',
    '3 meses', TRUE
),

-- 5.2. Demais peças de revisão para VW Gol 1.0 8V (para montar kit no carrinho)
(
    (SELECT id FROM categorias WHERE slug = 'filtro-de-ar'),
    (SELECT id FROM marcas WHERE nome = 'Tecfil'),
    (SELECT id FROM usuarios WHERE email = 'admin@autopecas.local'),
    'SYS-1010',
    'Filtro de Ar do Motor Tecfil ARL6096',
    'ARL-6096', 'ARL6096', 32.50,
    'Comprimento: 345mm | Largura: 136mm | Altura: 58mm',
    'Elemento filtrante de ar em papel especial para motores VW 1.0.',
    '3 meses', TRUE
),
(
    (SELECT id FROM categorias WHERE slug = 'velas-e-cabos'),
    (SELECT id FROM marcas WHERE nome = 'NGK'),
    (SELECT id FROM usuarios WHERE email = 'admin@autopecas.local'),
    'SYS-1020',
    'Jogo de Velas de Ignição NGK BKR6E-D (4 unidades)',
    'BKR6E-D', 'BKR6ED', 89.90,
    'Rosca: 14mm | Sextavado: 16mm | Folga: 0,8mm',
    'Jogo com 4 velas resistivas originais para motores Flex.',
    '6 meses', TRUE
),
(
    (SELECT id FROM categorias WHERE slug = 'correias-e-tensores'),
    (SELECT id FROM marcas WHERE nome = 'Gates'),
    (SELECT id FROM usuarios WHERE email = 'admin@autopecas.local'),
    'SYS-1030',
    'Correia Dentada Gates PowerGrip 5565XS',
    '5565XS', '5565XS', 74.90,
    '135 dentes | Largura: 19mm',
    'Correia sincronizadora reforçada em fibra de vidro para VW EA111.',
    '6 meses', TRUE
),

-- 5.3. Duas Pastilhas de Freio equivalentes para Chevrolet Onix/Prisma
(
    (SELECT id FROM categorias WHERE slug = 'pastilha-de-freio'),
    (SELECT id FROM marcas WHERE nome = 'Cobreq'),
    (SELECT id FROM usuarios WHERE email = 'admin@autopecas.local'),
    'SYS-2001',
    'Jogo de Pastilhas de Freio Dianteira Cobreq N-386',
    'N-386', 'N386', 94.00,
    'Comprimento: 133,1mm | Altura: 48,4mm | Espessura: 17,5mm',
    'Pastilha dianteira sistema Teves sem sensor de desgaste.',
    '3 meses', TRUE
),
(
    (SELECT id FROM categorias WHERE slug = 'pastilha-de-freio'),
    (SELECT id FROM marcas WHERE nome = 'Fras-le'),
    (SELECT id FROM usuarios WHERE email = 'admin@autopecas.local'),
    'SYS-2002',
    'Jogo de Pastilhas de Freio Dianteira Fras-le PD/1366',
    'PD/1366', 'PD1366', 112.50,
    'Comprimento: 133,1mm | Altura: 48,4mm | Espessura: 17,5mm',
    'Pastilha dianteira linha Cerâmica com menor ruído e poeira.',
    '6 meses', TRUE
),

-- 5.4. Óleo de Motor (multiveículo) e Peça INATIVA para testar RN05
(
    (SELECT id FROM categorias WHERE slug = 'oleos-e-fluidos'),
    (SELECT id FROM marcas WHERE nome = 'Mobil'),
    (SELECT id FROM usuarios WHERE email = 'admin@autopecas.local'),
    'SYS-3001',
    'Óleo de Motor Mobil Super Sintético 5W-40 (1 Litro)',
    'MOB-5W40-1L', 'MOB5W401L', 46.90,
    'Embalagem: 1 Litro | API SP / ACEA A3/B4',
    'Lubrificante 100% sintético para motores flex, gasolina e etanol.',
    'Validade na embalagem', TRUE
),
(
    (SELECT id FROM categorias WHERE slug = 'filtro-de-oleo'),
    (SELECT id FROM marcas WHERE nome = 'Tecfil'),
    (SELECT id FROM usuarios WHERE email = 'admin@autopecas.local'),
    'SYS-9999',
    'Filtro de Óleo Tecfil PSL560 (Sem Estoque - Teste Inativo)',
    'PSL-560', 'PSL560', 26.50,
    'Altura: 75mm | Diâmetro Externo: 66mm',
    'Item cadastrado como inativo para validar ocultação na vitrine.',
    '3 meses', FALSE
)
ON CONFLICT (marca_id, codigo_normalizado) DO NOTHING;

-- ============================================================================
-- 6. FOTOS DE CAPA DAS PEÇAS
-- ============================================================================
INSERT INTO peca_fotos (peca_id, url, ordem, principal)
SELECT id,
       'https://placehold.co/600x600/0f172a/38bdf8?text=' || REPLACE(codigo_normalizado, ' ', '+'),
       0,
       TRUE
FROM pecas
ON CONFLICT DO NOTHING;

-- ============================================================================
-- 7. CÓDIGOS DE CONVERSÃO (OEM e Equivalentes entre Marcas)
-- ============================================================================

-- Conversões do Filtro Tecfil PSL55 (busca por OEM VW ou Mann/Bosch acha ele)
INSERT INTO codigos_conversao (peca_id, marca_referencia, codigo, codigo_normalizado) VALUES
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'PSL55'),      'VW Original', '030-115-561-AN', '030115561AN'),
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'PSL55'),      'Mann-Filter', 'W 712/52',       'W71252'),
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'PSL55'),      'Bosch',       '0 986 B00 021',  '0986B00021'),

-- Conversões do Filtro Mann W712/52
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'W71252'),     'VW Original', '030-115-561-AN', '030115561AN'),
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'W71252'),     'Tecfil',      'PSL-55',         'PSL55'),

-- Conversões do Filtro Bosch 0986B00021
    ((SELECT id FROM pecas WHERE codigo_normalizado = '0986B00021'), 'VW Original', '030-115-561-AN', '030115561AN'),
    ((SELECT id FROM pecas WHERE codigo_normalizado = '0986B00021'), 'Tecfil',      'PSL-55',         'PSL55'),

-- Conversões das Pastilhas Onix/Prisma (Cobreq <-> Fras-le <-> GM OEM)
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'N386'),       'GM Original', '94731090',       '94731090'),
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'N386'),       'Fras-le',     'PD/1366',        'PD1366'),
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'PD1366'),     'GM Original', '94731090',       '94731090'),
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'PD1366'),     'Cobreq',      'N-386',          'N386')
ON CONFLICT (peca_id, marca_referencia, codigo_normalizado) DO NOTHING;

-- ============================================================================
-- 8. APLICAÇÕES (Compatibilidade Peça x Veículo x Intervalo de Anos)
-- ============================================================================
INSERT INTO peca_aplicacoes (peca_id, veiculo_id, ano_inicio, ano_fim, observacao) VALUES
    -- Filtros de óleo VW (servem em Gol e Fox 1.0 8V)
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'PSL55'),      (SELECT id FROM veiculos WHERE modelo = 'Gol'),    2008, 2016, 'Motor EA111'),
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'PSL55'),      (SELECT id FROM veiculos WHERE modelo = 'Fox'),    2008, 2015, 'Motor EA111'),
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'W71252'),     (SELECT id FROM veiculos WHERE modelo = 'Gol'),    2008, 2016, 'Motor EA111'),
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'W71252'),     (SELECT id FROM veiculos WHERE modelo = 'Fox'),    2008, 2015, 'Motor EA111'),
    ((SELECT id FROM pecas WHERE codigo_normalizado = '0986B00021'), (SELECT id FROM veiculos WHERE modelo = 'Gol'),    2008, 2016, 'Motor EA111'),

    -- Filtro de ar, vela e correia no Gol 1.0 8V
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'ARL6096'),    (SELECT id FROM veiculos WHERE modelo = 'Gol'),    2008, 2016, 'G5 e G6'),
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'BKR6ED'),     (SELECT id FROM veiculos WHERE modelo = 'Gol'),    2008, 2016, 'Motor Flex'),
    ((SELECT id FROM pecas WHERE codigo_normalizado = '5565XS'),     (SELECT id FROM veiculos WHERE modelo = 'Gol'),    2008, 2016, 'Motor EA111 8V'),

    -- Pastilhas de freio no Onix e Prisma
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'N386'),       (SELECT id FROM veiculos WHERE modelo = 'Onix'),   2013, 2019, 'Eixo dianteiro'),
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'N386'),       (SELECT id FROM veiculos WHERE modelo = 'Prisma'), 2013, 2019, 'Eixo dianteiro'),
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'PD1366'),     (SELECT id FROM veiculos WHERE modelo = 'Onix'),   2013, 2019, 'Eixo dianteiro'),
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'PD1366'),     (SELECT id FROM veiculos WHERE modelo = 'Prisma'), 2013, 2019, 'Eixo dianteiro'),

    -- Óleo 5W-40 aplicado em múltiplos carros
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'MOB5W401L'),  (SELECT id FROM veiculos WHERE modelo = 'Gol'),    2008, 2016, 'Capacidade: 4 litros'),
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'MOB5W401L'),  (SELECT id FROM veiculos WHERE modelo = 'Palio'),  2010, 2017, 'Motor Fire Evo'),

    -- Peça inativa vinculada ao Palio (não deve aparecer nas buscas ativas)
    ((SELECT id FROM pecas WHERE codigo_normalizado = 'PSL560'),     (SELECT id FROM veiculos WHERE modelo = 'Palio'),  2010, 2017, 'Teste inativo')
ON CONFLICT (peca_id, veiculo_id, ano_inicio, ano_fim) DO NOTHING;

COMMIT;