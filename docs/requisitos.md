# Documento de Especificação de Requisitos (ERS)
**Projeto:** Catálogo Digital e Orçamento de Autopeças (MVP)  
**Versão:** 1.0  
**Data:** Dezembro/2026  

---

## 1. Visão Geral

* **Contexto atual:** Loja física consolidada de autopeças que utiliza o sistema **Syscomp** para controle interno e realiza vendas remotas para clientes fidelizados via WhatsApp.
* **Problema:** O atendimento manual exige múltiplas perguntas sobre o veículo para evitar erros de compatibilidade, gerando risco de devoluções e lentidão na passagem de orçamentos.
* **Objetivo do MVP:** Disponibilizar um catálogo online focado em peças de manutenção preventiva onde o cliente possa filtrar por veículo, pesquisar por código (ou equivalência), comparar marcas/valores e enviar o orçamento pronto para o WhatsApp da loja.

---

## 2. Escopo do MVP

| Entra no MVP (v1.0) | Fica fora do MVP (Evoluções futuras) |
| :--- | :--- |
| Catálogo visual focado em manutenção preventiva | Integração direta/automática com o ERP Syscomp |
| Filtro por veículo (Modelo, Ano, Motor, Válvulas) | Pagamento online (Cartão/Pix) e cálculo de frete |
| Busca por código principal e códigos equivalentes | Busca por upload de foto (visão computacional) |
| Comparação de marcas e preços lado a lado | Importação em massa via planilha CSV/Excel |
| Carrinho com envio formatado para o WhatsApp | Área de login e histórico de pedidos para o cliente |
| Painel Admin para cadastro e ativação de peças | Controle automático de baixa de estoque |

---

## 3. Requisitos Funcionais (RF)

| ID | Requisito | Origem |
| :--- | :--- | :--- |
| **RF01** | Filtrar peças compatíveis por Modelo, Ano, Motor e Válvulas do veículo. | US01 |
| **RF02** | Manter o veículo selecionado salvo durante a navegação da sessão. | US01 |
| **RF03** | Pesquisar peças pelo código do fabricante ou por códigos de conversão. | US02 |
| **RF04** | Exibir categorias de manutenção preventiva (filtros, freios, correias, velas, fluidos) com fotos. | US03 |
| **RF05** | Exibir página de detalhes com galeria de fotos, medidas, aplicações e códigos equivalentes. | US04 |
| **RF06** | Listar marcas equivalentes ordenáveis por preço e permitir comparação lado a lado (até 3 peças). | US05 |
| **RF07** | Adicionar, remover e alterar quantidades de peças no carrinho de orçamento. | US06 |
| **RF08** | Gerar link do WhatsApp (`wa.me`) com mensagem contendo veículo, itens, códigos e total estimado. | US07 |
| **RF09** | Permitir login administrativo para cadastrar/editar peças, fotos, aplicações e conversões. | US08 |
| **RF10** | Permitir ativar/desativar peças e atualizar preços rapidamente no painel administrativo. | US09 |

---

## 4. Regras de Negócio (RN)

* **RN01 — Compatibilidade composta:** A aplicação de uma peça a um veículo é definida pela combinação de **Modelo + Ano + Motor + Válvulas**. Uma mesma peça pode possuir múltiplas aplicações.
* **RN02 — Normalização de código:** A busca por código deve ignorar espaços, hífens, pontos e diferenças entre maiúsculas e minúsculas (ex: `PSL-55` equivale a `psl55`).
* **RN03 — Equivalência de marcas:** Peças de marcas diferentes vinculadas ao mesmo código de conversão ou mesma aplicação devem aparecer como opções comparáveis entre si.
* **RN04 — Fechamento assistido:** O envio pelo site não garante reserva de estoque nem efetua cobrança; a confirmação final ocorre no atendimento via WhatsApp para evitar devoluções.
* **RN05 — Inativação lógica:** Peças sem estoque devem ser marcadas como inativas (ocultas na vitrine pública) em vez de excluídas permanentemente do banco de dados.

---

## 5. Requisitos Não Funcionais (RNF)

* **RNF01 — Responsividade (Mobile-First):** A interface pública deve priorizar o uso em smartphones, pois o fluxo termina no WhatsApp e clientes/mecânicos acessam majoritariamente pelo celular.
* **RNF02 — Desempenho de busca:** Consultas por código e filtros de veículo devem retornar resultados em menos de 1 segundo para a base inicial.
* **RNF03 — Segurança:** O painel administrativo deve exigir autenticação com senha criptografada (hash) e proteção das rotas de escrita na API.
* **RNF04 — Clareza visual:** Imagens de peças devem ter carregamento otimizado e boa definição para auxiliar clientes que identificam o produto visualmente.

---

## 6. Backlog do MVP — Histórias de Usuário

### Épico 1: Busca e Descoberta (Cliente)

#### US01 — Filtro por Veículo
> **Como** cliente, **quero** filtrar peças informando modelo do carro, ano, motor e válvulas, **para** ver apenas peças compatíveis com o meu veículo.

**Critérios de Aceite:**
- [ ] Deve permitir selecionar sequencialmente: Marca/Modelo, Ano, Motor (ex: 1.0, 1.6) e Válvulas (ex: 8V, 16V).
- [ ] O veículo selecionado deve ficar salvo na sessão enquanto o cliente navega pelo site.
- [ ] Deve exibir claramente a lista de peças compatíveis com o carro escolhido.

#### US02 — Busca por Código e Conversão de Código
> **Como** cliente (ou mecânico), **quero** pesquisar uma peça pelo código do fabricante ou código equivalente, **para** encontrar rapidamente o produto exato ou um similar compatível.

**Critérios de Aceite:**
- [ ] A barra de busca deve pesquisar tanto no código principal da peça quanto na lista de códigos de conversão (equivalentes).
- [ ] Deve ignorar espaços, traços ou letras maiúsculas/minúsculas na busca (conforme RN02).
- [ ] Quando encontrar por código equivalente, mostrar a peça e indicar que ela é compatível com o código buscado.

#### US03 — Navegação Visual por Manutenção Preventiva
> **Como** cliente que não sabe o nome técnico ou código da peça, **quero** navegar por categorias com fotos reais (filtros, freios, correias, velas, fluidos), **para** identificar visualmente o que preciso.

**Critérios de Aceite:**
- [ ] A página inicial deve exibir as categorias de manutenção preventiva com imagens claras.
- [ ] Os cards de produto devem destacar a foto da peça em boa resolução, marca e preço.

---

### Épico 2: Detalhes e Comparação (Cliente)

#### US04 — Página de Detalhes da Peça
> **Como** cliente, **quero** ver fotos, medidas, códigos equivalentes e todos os veículos compatíveis de uma peça, **para** ter segurança antes de pedir.

**Critérios de Aceite:**
- [ ] Exibir galeria de fotos da peça, marca, valor, medidas/especificações técnicas e código do produto.
- [ ] Exibir tabela ou lista com todas as aplicações (veículos, anos, motores e válvulas).
- [ ] Exibir lista de códigos de conversão (equivalentes de outras marcas).

#### US05 — Comparação de Marcas e Valores
> **Como** cliente, **quero** comparar marcas e preços de peças equivalentes para o meu carro, **para** escolher a melhor relação custo-benefício.

**Critérios de Aceite:**
- [ ] Na página de uma peça (ou na listagem filtrada), o sistema deve mostrar outras marcas equivalentes (mesma aplicação ou mesmo código de conversão) ordenáveis por menor preço.
- [ ] Deve permitir selecionar até 3 peças para ver um comparativo lado a lado (Foto, Marca, Preço, Medidas e Observações).

---

### Épico 3: Carrinho e Fechamento no WhatsApp (Cliente)

#### US06 — Carrinho de Orçamento
> **Como** cliente, **quero** adicionar várias peças ao carrinho e ajustar quantidades, **para** montar meu kit de revisão de uma vez.

**Critérios de Aceite:**
- [ ] Permitir adicionar, remover e alterar a quantidade de itens.
- [ ] Exibir o valor unitário de cada item e o subtotal estimado do pedido.

#### US07 — Envio do Pedido para o WhatsApp
> **Como** cliente, **quero** enviar meu carrinho direto para o WhatsApp da loja já com os dados do meu carro, **para** tirar dúvidas finais e fechar a compra sem risco de pedir peça errada.

**Critérios de Aceite:**
- [ ] Ao clicar em "Fechar pedido no WhatsApp", abrir o link do WhatsApp (`wa.me`) com uma mensagem pré-formatada.
- [ ] A mensagem deve incluir automaticamente: dados do veículo filtrado (ou campo opcional para digitar), lista de peças com código, marca, quantidade e preço, e o total estimado.

---

### Épico 4: Painel Administrativo (Lojista)

#### US08 — Cadastro de Peças, Aplicações e Conversões
> **Como** lojista, **quero** cadastrar e editar peças com fotos, preço, medidas, códigos equivalentes e lista de veículos compatíveis, **para** manter o catálogo atualizado.

**Critérios de Aceite:**
- [ ] Acesso protegido por login e senha.
- [ ] Formulário para cadastrar dados básicos (nome, categoria, marca, preço, medidas, código principal e upload de fotos).
- [ ] Permitir vincular múltiplos veículos (aplicações) e múltiplos códigos de conversão à mesma peça.

#### US09 — Controle Rápido de Preço e Disponibilidade
> **Como** lojista, **quero** ativar/desativar uma peça ou alterar seu preço rapidamente, **para** evitar que clientes peçam itens fora de estoque ou com valor desatualizado.

**Critérios de Aceite:**
- [ ] Listagem administrativa com busca rápida por código ou nome.
- [ ] Botão de alternância (ativo/inativo) para ocultar peças sem estoque sem excluí-las do banco (conforme RN05).

---

## 7. Histórico de Versões

| Versão | Data | Descrição | Autor |
| :--- | :--- | :--- | :--- |
| 1.0 | Dez/2026 | Versão inicial consolidada após levantamento com a cliente via WhatsApp. | Equipe do Projeto |