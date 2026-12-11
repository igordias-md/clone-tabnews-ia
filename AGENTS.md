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
npm test             # faz o build, sobe o servidor na porta 3100, roda os testes (Vitest) e desliga o servidor
npm run lint         # verifica o código com ESLint
npm run format       # formata os arquivos com Prettier
npm run format:check # verifica se os arquivos estão formatados
```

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
- Os testes ficam em `tests/` e usam **Vitest** (`vitest.config.mjs`). O `tests/global-setup.js` sobe o build de produção com `next start` antes dos testes e encerra o servidor no fim. Os testes acessam o endereço do servidor com `inject("baseUrl")`.
- A formatação fica por conta do Prettier, com a configuração padrão. Não formate manualmente nem crie regras de estilo no ESLint.
- Mantenha este arquivo atualizado sem esperar pedido: ao adicionar ou mudar ferramentas, scripts, comandos ou convenções, atualize o `AGENTS.md` no mesmo commit.
