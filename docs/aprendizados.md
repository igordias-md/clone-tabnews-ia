# Aprendizados até o momento (02/12/2026)

Registro do que foi feito no **clone-tabnews-ia** desde o início (24/10/2026) e do que cada etapa ensinou. O projeto é construído com agentes de IA, então boa parte dos aprendizados é sobre **como trabalhar com eles**, além do código.

## Linha do tempo

| Data  | Commit    | O que foi feito                                                    |
| ----- | --------- | ------------------------------------------------------------------ |
| 24/10 | `5f89128` | Repositório criado com o README                                    |
| 03/11 | `ca9f1bd` | Site migrado para Next.js 16 com App Router                        |
| 06/11 | `830045f` | `AGENTS.md` criado e importado pelo `CLAUDE.md`                    |
| 11/11 | `dd5c657` | Página "Em construção" com total de conteúdos do TabNews e confete |
| 14/11 | `8f567ee` | Skill `vercel-react-best-practices` instalada para os agentes      |
| 14/11 | `4aff911` | Página inicial otimizada (geração estática, timeout, confete leve) |
| 18/11 | `4930af9` | Medição de performance documentada em `docs/`                      |
| 24/11 | `b7aef8c` | ESLint e Prettier configurados                                     |
| 24/11 | `7af69fd` | ESLint e Prettier documentados no `AGENTS.md`                      |
| 24/11 | `2f0f0b0` | Convenção: manter o `AGENTS.md` atualizado sem esperar pedido      |
| 27/11 | `3c5decf` | Hook de pre-commit com Husky e lint-staged                         |

## 1. Next.js com App Router

- **Server Components por padrão.** `app/page.js` é um componente assíncrono que roda no servidor: ele busca o total de conteúdos na API do TabNews com `await` direto no componente, sem `useEffect` nem estado.
- **Client Components só onde precisa.** O confete (`app/confetti.js`) usa `window`, estado e eventos, então leva `"use client"`. O resto da página continua no servidor e não manda JavaScript a mais para o navegador.
- **`layout.js` define o HTML comum** (`lang="pt-BR"`, CSS global e o `metadata` com o título da aba).
- **Dado útil escondido no header.** A API do TabNews devolve o total de registros no header `x-pagination-total-rows`. Pedir `per_page=1` basta para ler esse número sem baixar a lista inteira.

## 2. Performance

A primeira versão consultava a API do TabNews a cada visita. A otimização (`4aff911`) trouxe quatro lições:

- **Geração estática com revalidação (ISR).** `export const revalidate = 60` faz a página ser gerada uma vez e servida do cache, sendo refeita em segundo plano no máximo a cada 60 segundos. A resposta do servidor caiu de ~57–70 ms para ~2 ms, e a página deixou de depender da velocidade da API externa.
- **Sempre limite o tempo de chamadas externas.** `AbortSignal.timeout(3000)` evita que uma API lenta trave a página. Junto com o `try/catch`, a página mostra uma mensagem amigável em vez de quebrar.
- **Carregue sob demanda o que não é essencial.** `next/dynamic` com `ssr: false` tira o `react-confetti` do carregamento inicial.
- **Respeite o usuário e libere recursos.** O confete não aparece para quem configurou `prefers-reduced-motion`, sai da tela quando termina e o `resize` usa listener passivo com `requestAnimationFrame`.

Sobre medir (`docs/medicao-performance-2026-11-18.md`):

- **Meça antes e depois, em modo de produção** (`next build` + `next start`), usando a mediana de várias execuções. Uma medição só engana.
- **Uma dependência externa distorce a comparação.** Num dia a API do TabNews estava mais rápida e o ganho aparente caiu de −46% para −18% no LCP. O ganho real foi a **estabilidade**: o pior caso da versão antiga chegou a 624 ms, contra 180 ms da nova.
- **No celular com rede lenta, as versões empataram.** Ali o gargalo é a rede e o download de CSS/JS, não o servidor. Otimizar uma parte não melhora o que é limitado por outra.
- **Em produção (Vercel)**, o header `x-vercel-cache` (`HIT`, `STALE`) confirma se a página está saindo do cache da CDN.

## 3. Qualidade de código automatizada

- **ESLint** com `eslint-config-next/core-web-vitals`, seguindo a documentação oficial do Next.js, no formato _flat config_ (`eslint.config.mjs`).
- **Prettier** com a configuração padrão, integrado ao ESLint via `eslint-config-prettier` para os dois não brigarem. Estilo é responsabilidade do Prettier, não de regras do ESLint.
- **Husky + lint-staged** rodam `eslint --fix` e `prettier --write` só nos arquivos em stage a cada commit. O script `prepare: "husky"` ativa o hook automaticamente no `npm install`.
- **CI no GitHub Actions** (`.github/workflows/linting.yaml`): a cada pull request, os jobs **ESLint** e **Prettier** rodam em paralelo com `npm ci`. O hook local pode ser pulado; o CI é a garantia de que nada fora do padrão entra na `main`.
- **Não pule o hook com `--no-verify`.** Se o commit é barrado, o certo é corrigir o erro.
- **Cuidado com comandos que criam pastas por engano:** apareceu uma pasta `--help/` solta na raiz do projeto (ignorada pelo Git), provavelmente criada ao rodar `husky --help`, que o Husky 9 interpreta como nome de diretório. Ela foi apagada em 02/12/2026.

## 4. Trabalhando com agentes de IA

- **Uma única fonte de instruções.** O `AGENTS.md` concentra stack, comandos e convenções, e o `CLAUDE.md` só o importa (`@AGENTS.md`). Assim qualquer agente lê as mesmas regras.
- **Skills dão conhecimento especializado.** A skill `vercel-react-best-practices` (instalada em `.agents/` e registrada em `skills-lock.json`) foi o guia da otimização de performance. Arquivos de terceiros como esses ficam fora do Prettier (`.prettierignore`).
- **O harness deve se auto melhorar.** Ao configurar ESLint e Prettier, a documentação no `AGENTS.md` só veio depois de uma pergunta. A lição virou convenção escrita: ao mudar ferramentas, scripts ou convenções, o agente atualiza o `AGENTS.md` no mesmo commit, sem esperar pedido.
- **Commits pequenos e descritivos**, em pt-BR, no imperativo e com o porquê no corpo quando não é óbvio. O histórico serve de documentação (este arquivo foi escrito a partir dele).

## Próximos passos possíveis

- Colocar o CSS crítico direto no HTML para melhorar o LCP no celular (sugestão da medição de 18/11).
- Começar as funcionalidades do TabNews de fato (listagem de publicações, páginas de conteúdo).
- Adicionar testes automatizados e rodá-los no CI.
