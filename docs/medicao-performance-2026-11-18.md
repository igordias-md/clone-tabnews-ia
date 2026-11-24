# Medição de performance da página inicial (18/11/2026)

Refiz a medição e a conclusão é a mesma da rodada de 17/11. A página nova responde de 4 a 25 vezes mais rápido no servidor e não depende mais da velocidade da API do TabNews. No celular com rede lenta, as duas versões continuam praticamente empatadas.

## Método

O código não mudou desde a última medição (continua em `4aff911`). Por isso usei o mesmo método:

- **Antes:** versão `dd5c657`
- **Depois:** versão `4aff911`
- As duas versões rodaram em modo de produção (`next build` + `next start`) na mesma máquina.
- Resposta do servidor: mediana de 30 requisições com `curl`.
- Navegador: 9 cargas por versão e cenário, cada uma com o cache vazio. O valor mostrado é a mediana.

## Servidor e JavaScript

| Métrica                                         | Antes (17/11) | Depois (17/11) | Antes (hoje) | Depois (hoje) |
| ----------------------------------------------- | ------------- | -------------- | ------------ | ------------- |
| Resposta do servidor, mediana de 30 requisições | 70,0 ms       | 1,8 ms         | 57,3 ms      | **2,3 ms**    |
| Pior resposta nessas 30                         | 151,6 ms      | 3,4 ms         | 130,8 ms     | **6,0 ms**    |
| JavaScript inicial (gzip)                       | 183,4 KB      | 181,7 KB       | 183,4 KB     | 181,7 KB      |

## Computador sem limitação de rede (mediana de 9 cargas)

| Métrica                                   | Antes (17/11) | Depois (17/11) | Antes (hoje) | Depois (hoje) |
| ----------------------------------------- | ------------- | -------------- | ------------ | ------------- |
| Resposta do servidor                      | 153 ms        | 15 ms          | 62 ms        | **13 ms**     |
| LCP (quando o conteúdo principal aparece) | 288 ms        | 156 ms         | 160 ms       | **132 ms**    |
| Pior LCP nas 9 cargas                     | n/d           | n/d            | 624 ms       | **180 ms**    |
| Carregamento completo                     | 365 ms        | 243 ms         | 227 ms       | 210 ms        |

## Celular simulado (4G lenta, CPU 4× mais lenta)

| Métrica                  | Antes (17/11) | Depois (17/11) | Antes (hoje) | Depois (hoje) |
| ------------------------ | ------------- | -------------- | ------------ | ------------- |
| LCP                      | 1.252 ms      | 1.252 ms       | 1.232 ms     | 1.240 ms      |
| CLS (layout que se mexe) | 0,00          | 0,00           | 0,00         | 0,00          |

## O que mudou em relação a 17/11

- **A versão nova está estável.** Ela respondeu em 13 a 15 ms no computador nas duas rodadas, e o LCP ficou entre 132 e 156 ms.
- **A versão antiga melhorou hoje, mas só porque a API do TabNews estava mais rápida.** Por isso, no computador, o ganho no LCP caiu de −46% para −18%. A variação também mostra o risco que a mudança eliminou: a versão antiga teve uma carga com LCP de 624 ms quando a API demorou. A mais lenta da versão nova ficou em 180 ms. A própria API levou de 63 a 437 ms para responder durante esta medição.
- **No celular, as versões empatam de novo.** A diferença de 8 ms está dentro da variação normal. Quase metade do tempo (~565 ms) é a latência simulada da rede 4G, e o resto é baixar o CSS e o JavaScript.
- **O JavaScript não mudou:** os valores são os mesmos de 17/11, byte a byte.

## Em produção (Vercel)

A página continua saindo do cache da CDN (`x-vercel-cache: HIT`). Ela respondeu em 53 a 139 ms, contra 75 a 260 ms em 17/11, incluindo a viagem de rede até a Vercel. A primeira resposta veio como `STALE`, que é o esperado: a página é gerada de novo em segundo plano a cada 60 segundos.

## O que ainda pesa

O mesmo de antes. No celular, o CSS e os scripts do Next.js atrasam a primeira vez que a página aparece. O próximo passo para melhorar o LCP no celular seria colocar o CSS direto no HTML.
