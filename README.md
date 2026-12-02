# **MIXMENT**

@pehedemacedo

# Sistema de Gestão de Pedidos de Produção

Projeto acadêmico desenvolvido em equipe no **SENAI**, como parte das
atividades de integração das unidades curriculares de Linguagem de
Marcação, Programação Back-End, Banco de Dados e Projetos, sob
orientação do professor Rogério.

## Sobre o projeto

O Sistema de Gestão de Pedidos de Produção tem como proposta organizar e
acompanhar os pedidos de uma empresa, centralizando informações e
facilitando o controle das etapas do processo produtivo.

A solução busca oferecer uma estrutura para registrar pedidos,
acompanhar seu andamento e manter os dados organizados. O projeto também
contempla a criação de uma interface para interação com os usuários e a
integração com uma estrutura de banco de dados.

## Objetivo

Desenvolver, em equipe, um sistema que integre os conhecimentos
trabalhados nas unidades curriculares, contemplando:

- Uma interface organizada e funcional;
- Operações CRUD (Create, Read, Update e Delete);
- Um banco de dados para armazenamento das informações;
- Uma estrutura de aplicação bem organizada;
- Planejamento, documentação e desenvolvimento colaborativo.

## Funcionalidades previstas

De acordo com o escopo apresentado para o projeto, o sistema deverá
contemplar:

- **Página institucional:** apresentação da empresa e de suas
  informações;
- **Login:** acesso dos usuários ao sistema;
- **Cadastro de pedidos:** registro das solicitações de produção;
- **Acompanhamento de pedidos:** consulta do andamento dos pedidos;
- **Navegação:** menus, botões e telas para facilitar o uso;
- **Banco de dados:** armazenamento e gerenciamento das informações;
- **Operações CRUD:** criação, consulta, atualização e exclusão de
  registros.

As funcionalidades podem ser detalhadas e ajustadas durante as etapas de
desenvolvimento.

## Tecnologias e conhecimentos envolvidos

O projeto integra conteúdos de diferentes unidades curriculares:

---

Área Aplicação no projeto

---

HTML Estruturação das páginas e telas

CSS Estilização e organização visual da
interface

JavaScript Recursos e interações no Front-End,
quando aplicáveis

Programação Back-End Processamento das informações e
regras do sistema

Banco de Dados / SQL Modelagem, armazenamento e consulta
de dados

Projetos Planejamento, documentação e
organização das entregas

---

O material de orientação também apresenta Python com Tkinter como
referência para a construção de interfaces e integração com o Back-End.
A definição da arquitetura e das tecnologias efetivamente utilizadas
deve acompanhar a implementação do grupo.

## Organização do desenvolvimento

O trabalho utiliza práticas de metodologias ágeis para organizar as
atividades, dividir responsabilidades e acompanhar o progresso.

Entre os recursos de organização apresentados estão:

- **Kanban:** visualização das tarefas e de seus estados;
- **Daily:** acompanhamento das atividades e alinhamento da equipe;
- **Sprints:** divisão do desenvolvimento em etapas com entregas
  definidas;
- **Feedback:** avaliação e ajustes ao longo do projeto.

## Equipe

Integrantes apresentados no material do projeto:

- Arthur
- Enzo
- Felipe
- Jhonatan
- Pedro
- Thiago

## Estrutura do projeto

A organização dos arquivos pode ser apresentada da seguinte forma, de
acordo com a implementação:

```text
sistema-gestao-pedidos/
├── frontend/
│   ├── index.html
│   ├── css/
│   ├── js/
│   └── assets/
├── backend/
├── database/
├── docs/
└── README.md
```

> A estrutura acima é uma sugestão de organização. Os diretórios devem
> ser ajustados conforme a estrutura real do repositório.

## Status do projeto

Projeto acadêmico em desenvolvimento, seguindo as etapas de
planejamento, prototipação, documentação, implementação e validação.

## Orientação

**Professor:** Rogério\
**Instituição:** SENAI

---

Desenvolvido como atividade acadêmica de integração de conhecimentos em
desenvolvimento de sistemas.


## Entregas de loja (front-end)

- `pages/rastrear.html`: consulta de pedidos com histórico demonstrativo. Os pedidos de teste ficam centralizados em `PEDIDOS_MOCK` dentro de `js/loja.js`; substitua a função `consultarPedido()` por uma chamada à API/backend real. A validação de e-mail/CPF deve ser conectada ao mecanismo real de identificação.
- `pages/minha-conta.html`: estado de visitante com link para o login existente. Não há autenticação nem sessão de usuário implementadas neste repositório.
- `js/catalogo.js`: fonte única de produtos (`window.MIXMENT_PRODUTOS`). As páginas de categoria usam `data-categoria` para filtrar essa lista. Produtos reais e suas categorias devem ser carregados aqui ou, preferencialmente, por uma API. No momento, somente os três produtos que já apareciam em Jardinagem estão cadastrados; as demais categorias mostram estado vazio até receberem produtos reais.
- `js/loja.js` e `css/loja.css`: carrinho persistido no `localStorage`, contador compartilhado, painel lateral, remoção de itens e integração dos botões `compra`.

O projeto permanece estático (HTML/CSS/JavaScript). Para produção, pedidos, clientes, autenticação, estoque e preços precisam vir do backend; o `localStorage` e os mocks são apenas demonstração de interface.

## Catálogo de produtos via Excel

O catálogo do site é carregado de `data/produtos.xlsx`, na aba **Produtos**. Para cadastrar ou atualizar itens, edite essa planilha e publique o arquivo atualizado no mesmo caminho (`data/produtos.xlsx`). O site busca a planilha sem cache a cada carregamento.

Colunas obrigatórias: `id`, `categoria`, `nome`, `preco`. Colunas opcionais: `imagem`, `alt`, `parcelas`.

Categorias aceitas atualmente: `jardinagem`, `agricultura`, `construcao`, `ferramentas`, `pecas` e `acessorios`. O valor da coluna `categoria` deve ser exatamente um desses identificadores. Na coluna `imagem`, use um caminho acessível pelo navegador, preferencialmente iniciado por `/assets/`.

A leitura do Excel usa a biblioteca SheetJS carregada por CDN. Portanto, o site precisa ser servido por HTTP/HTTPS (por exemplo, GitHub Pages ou Live Server); abrir os HTML diretamente pelo protocolo `file://` não permite carregar a planilha por `fetch`.

**Importante:** editar o Excel apenas no computador não altera um site já publicado. Depois de editar, é necessário substituir/publicar `data/produtos.xlsx` no servidor. A planilha é a fonte única do catálogo; não edite os produtos em `js/catalogo.js`.
