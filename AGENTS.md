# AGENTS.md

Este arquivo orienta agentes de IA ao trabalhar neste repositório.

## Sobre o projeto

**clone-tabnews-ia** é uma implementação do [TabNews](https://tabnews.com.br) feita para o [curso.dev](https://curso.dev), construída com o auxílio de agentes de IA.

## Stack

- **Next.js** com **App Router** (diretório `app/`)
- **React**
- **JavaScript** puro (sem TypeScript)

## Comandos

```bash
npm install          # instala dependências e ativa os hooks do Git (Husky)
npm run dev          # servidor de desenvolvimento
npm run build        # build de produção
npm run start        # servidor de produção (após o build)
npm test             # sobe o banco, faz o build, sobe o servidor na porta 3100, roda os testes (Vitest) e desliga o servidor
npm run lint         # verifica o código com ESLint
npm run format       # formata os arquivos com Prettier
npm run format:check # verifica se os arquivos estão formatados
npm run services:up  # sobe o banco local (Postgres no Docker)
npm run services:stop # para o container do banco
npm run services:down # remove o container do banco
```

## Banco de dados local

O banco de desenvolvimento é um **PostgreSQL 19.0** (`postgres:19.0-alpine`) rodando no Docker, definido em `infra/compose.yaml`. As credenciais ficam no `.env.development` (só valem para o banco local), que o Compose lê com `env_file`. O `services:up` espera o healthcheck (`pg_isready`) passar antes de liberar o terminal. O código acessa o banco pelo módulo `infra/database.js` (pacote `pg`), importado a partir da raiz graças ao `baseUrl` do `jsconfig.json`. O container não tem volume: ao rodar `services:down`, os dados são apagados.

## Banco no Preview (Vercel)

O ambiente **Preview** da Vercel (deploy de cada branch/PR) usa um Postgres do **Neon**, informado pela variável `DATABASE_URL` cadastrada no painel da Vercel. Quando a `DATABASE_URL` existe, o `infra/database.js` usa ela (com SSL ligado) no lugar das credenciais separadas `POSTGRES_*`. As URLs de Preview são protegidas pela Vercel Authentication: só abrem logado na conta.

## Documentação

A pasta `docs/` guarda o histórico do projeto: medições de performance e o registro de aprendizados (`docs/aprendizados.md`). Consulte-a para entender decisões já tomadas e atualize o registro de aprendizados ao concluir etapas relevantes. O repositório é público, então o `docs/aprendizados.md` está no `.gitignore` e existe só na máquina local: nunca o adicione ao Git.

A pasta `estudos/` é o material de estudo pessoal do curso.dev, organizado por etapa (`estudos/curso-dev-deschamps.md`). Ela está no `.gitignore` e existe só na máquina local: nunca a adicione ao Git. Ao concluir uma nova etapa do projeto, acrescente uma seção no mesmo formato (conceitos, onde ver no código, perguntas para revisar e espaço para anotações) sem apagar as anotações existentes.

## Convenções

- Idioma do conteúdo, da interface e das mensagens de commit: **português (pt-BR)**.
- Mensagens de commit no imperativo e no presente (ex.: "Adiciona página de publicações").
- Antes de commitar, rode `npm run lint` e `npm run format:check`. Os dois precisam passar.
- Um hook de pre-commit (Husky + lint-staged, configurado em `.husky/pre-commit` e na chave `lint-staged` do `package.json`) roda `eslint --fix` e `prettier --write` nos arquivos em stage e inclui as correções no commit. Se sobrar erro que não dá para corrigir sozinho, o commit é barrado: corrija o erro em vez de pular o hook com `--no-verify`.
- Todo pull request roda o workflow `.github/workflows/linting.yaml` (GitHub Actions), com os jobs **ESLint** (`npm run lint`) e **Prettier** (`npm run format:check`). Os dois precisam passar.
- Todo pull request também roda o workflow `.github/workflows/tests.yaml`, com o job **Vitest** (`npm test`), que também precisa passar.
- Os testes ficam em `tests/` e usam **Vitest** (`vitest.config.mjs`). O `tests/global-setup.js` sobe o build de produção com `next start` antes dos testes e encerra o servidor no fim. Os testes acessam o endereço do servidor com `inject("baseUrl")`. O ESLint aplica as regras recomendadas do `@vitest/eslint-plugin` nos arquivos de `tests/` (ex.: todo teste precisa ter um `expect`, e títulos não podem se repetir). Como o `next start` roda em modo produção e não lê o `.env.development`, o global setup carrega esse arquivo com `process.loadEnvFile` antes de subir o servidor.
- **Toda rota precisa de um teste E2E**: o teste faz a requisição HTTP ao servidor de verdade, que consulta o banco de verdade, sem mocks. Rotas da API ficam em `app/api/v1/...` e o teste espelha o caminho e o método, em `tests/api/v1/<rota>/<método>.test.js` (ex.: `tests/api/v1/status/get.test.js`).
- A formatação fica por conta do Prettier, com a configuração padrão. Não formate manualmente nem crie regras de estilo no ESLint.
- Mantenha este arquivo atualizado sem esperar pedido: ao adicionar ou mudar ferramentas, scripts, comandos ou convenções, atualize o `AGENTS.md` no mesmo commit.
