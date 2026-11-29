# ENEM União — preparação completa e gratuita para o Enem

Plataforma educacional **100% gratuita**, sem cadastro, sem anúncios e sem servidor: tudo roda no navegador, o progresso fica salvo no próprio aparelho (IndexedDB) e o site funciona offline como PWA instalável.

> Seu futuro não deveria depender de quanto você pode pagar para aprender.

## O que já funciona

| Sistema | O que faz |
|---|---|
| **Início** | Painel com meta, números reais do acervo, áreas, plano dos próximos dias, progresso por área e acesso rápido |
| **Trilhas** | Matriz de Referência do Enem por área → disciplina → objetos de conhecimento (≈ 160), com domínio por tópico e habilidades |
| **Aulas** | Leitor com sumário, barra de leitura, modo leitura, tema papel, tamanho de fonte, anotações, exemplos resolvidos passo a passo, laboratórios embutidos, exercícios guiados com dicas, questões, resumo, fórmulas, flashcards e referências |
| **Questões** | Banco com filtros (área, disciplina, assunto, dificuldade, situação), busca, lista virtualizada, eliminação de alternativas, resolução comentada por alternativa, favoritas e anotações |
| **Simulados** | 1º e 2º dia no formato oficial, por área, disciplina, assunto, dificuldade, competência ou personalizado; cronômetro, folha de respostas, marcação para revisão, salvamento automático, retomada, correção detalhada, pontos fracos e histórico comparativo |
| **Redação** | Temas oficiais 1998–2026 e autorais com textos motivadores, editor em folha de 30 linhas com salvamento automático, análise automática *só do que é verificável* (com limitações declaradas), autoavaliação pelas 5 competências, repertório por eixo, modelos comentados e exercícios |
| **Provas anteriores** | Todas as edições com link para o acervo oficial do Inep e registro dos seus acertos por área |
| **Plano de estudos** | Diagnóstico inicial, disponibilidade por dia, dias de descanso, distribuição ponderada por nível e desempenho real, redistribuição automática de atrasos, visões dia/semana/mês |
| **Revisão espaçada** | Revisões de aula em 1, 7 e 30 dias e flashcards com SM-2 |
| **Minha Jornada** | Tempo ativo por dia/semana/mês/disciplina, mapa de intensidade de 12 meses, metas, planejado × realizado, desempenho por área/disciplina/assunto/habilidade/competência, mapa de domínio, simulados, redações, conquistas, histórico de atividades, recomendações, relatório imprimível e CSV |
| **Ferramentas** | Tabela periódica (118 elementos + distribuição eletrônica), calculadora científica, construtor de gráficos, formulário, glossário, linha do tempo, mapa do Brasil (cartograma), anotações, Pomodoro/modo foco, biblioteca de fontes oficiais |
| **Laboratórios** | 16 simuladores em canvas (porcentagem, funções, juros, estatística, probabilidade, lançamento, pêndulo, plano inclinado, circuitos, ondas, lentes, gases, pH, genética, presa–predador) |
| **Busca global** | `Ctrl+K` ou `/`, índice montado num Web Worker |
| **Configurações** | Movimento reduzido, modo econômico (automático por capacidade do aparelho), alto contraste, tamanho do texto, backup/restauração validada, downloads offline por disciplina |

### Cronômetro de estudo honesto
O tempo só conta com a aba **visível**, a janela **em foco** e **atividade recente** (tolerância de inatividade por tipo de atividade: leitura, questões, simulado, redação…). O Pomodoro pergunta antes de somar tempo estudado fora da plataforma e nunca conta duas vezes o que o cronômetro já registrou.

## Conteúdo publicado (contagem real, gerada no build)

| Item | Quantidade |
|---|---|
| Aulas aprofundadas | 44 |
| Questões autorais comentadas | 96 |
| Flashcards | 297 |
| Mapas mentais | 18 |
| Temas de redação | 50 (30 oficiais + 20 autorais) |
| Laboratórios | 16 |
| Objetos de conhecimento mapeados | ≈ 160 |

**Transparência:**
- Todas as questões do banco são **autorais e inéditas**, identificadas como tal. Não há questões oficiais reescritas de memória nem gabaritos atribuídos ao Inep. As provas oficiais são acessadas no acervo do Inep (contêm material de terceiros com direitos reservados).
- Toda aula exibe o selo **“Revisão técnica pendente”** até ser revisada por especialista da disciplina.
- A transcrição da Matriz de Referência está marcada como aguardando conferência integral com o PDF oficial.
- Não existe “nota TRI” nos simulados: as questões autorais não têm parâmetros calibrados, e a página explica por quê.
- A análise de redação não atribui nota e lista o que não consegue avaliar.
- Tópicos da matriz ainda sem aula aparecem nas trilhas como “Aula em produção”.

As metas de longo prazo (1.000+ aulas, 10.000+ questões, 5.000+ flashcards…) dependem de expansão contínua do conteúdo; a arquitetura já está preparada para isso (conteúdo por disciplina carregado sob demanda, índice gerado no build, lista virtualizada, busca em worker).

## Métricas medidas

Medição real com `npm run build && npm run medir` (Lighthouse 12.6.1, Chromium headless, build de produção servido localmente sem compressão HTTP):

| Perfil | Rota | Desempenho | Acessibilidade | LCP | TBT | CLS |
|---|---|---|---|---|---|---|
| Celular | `#/` | 100 | 100 | 1,7 s | 20 ms | 0 |
| Celular | `#/aula/mt-porcentagem` | 100 | 100 | 1,4 s | 70 ms | 0 |
| Celular | `#/questoes` | 100 | 100 | 1,6 s | 0 ms | 0 |
| Celular | `#/jornada` | 99 | 100 | 1,9 s | 90 ms | 0 |
| Desktop | todas as acima | 100 | 100 | 0,4–0,5 s | 0–20 ms | ≤ 0,004 |

- **Celular:** perfil padrão do Lighthouse (Moto G Power emulado, 4G lento simulado, CPU 4× mais lenta).
- **Latência de interação (proxy de INP):** 25 interações por toque com CPU 4× mais lenta — maior latência observada: **72 ms** (meta: < 200 ms). O Lighthouse de navegação não mede INP; usamos a Event Timing API.
- Entre execuções, o desempenho no celular variou de 97 a 100. Resultados completos em `docs/desempenho.json`.

## Qualidade

```bash
npm run validar   # valida estrutura de aulas, gabaritos, vínculos, habilidades e referências
npm test          # 49 testes unitários (parser matemático, SM-2, planejador, redação, IndexedDB, backup…)
npm run build
npm run e2e       # fluxos reais no navegador + 20 rotas × 13 telas (320 px a 4K, retrato e paisagem) + axe-core WCAG 2.2 AA
npm run medir     # Lighthouse + latência de interação
```

## Como rodar

```bash
npm install
npm run dev
```

Build de produção em `dist/` (estático: funciona em qualquer hospedagem, inclusive subpastas, por usar rotas com `#`).

## Arquitetura

```
src/
  principal.js           entrada: preferências, sprite de ícones, casca, roteador, service worker
  nucleo/                html seguro, roteador com divisão de código, IndexedDB, eventos, preferências,
                         marcação das aulas, avaliador matemático sem eval, interface (diálogos, avisos)
  servicos/              perfil, registro (XP/diário), cronômetro, plano, progresso, questões, simulados,
                         redação, repetição espaçada, jornada, conquistas, notificações, backup, pomodoro
  componentes/           casca, mostrador SVG, questão, gráficos SVG acessíveis, lista virtual, paleta de busca
  paginas/               uma por rota (carregadas sob demanda)
  ferramentas/           tabela periódica, calculadora, gráficos, glossário, linha do tempo, mapa, anotações…
  laboratorios/          base com canvas (pausa fora da tela/aba oculta) + simuladores
  trabalhadores/         índice de busca em Web Worker
  conteudo/              catálogo, matriz, tópicos, aulas/, questoes/, mapas/, redacao/, flashcards, glossário…
scripts/                 gerar-indice, validar-conteudo, e2e, medir-desempenho, gerar-icones, captura
testes/                  testes unitários (Vitest)
```

- **Sem framework de interface**: HTML, CSS e JavaScript nativos. Vite só no build (divisão de código, minificação, service worker gerado com lista versionada de arquivos).
- **Conteúdo separado da interface**: aulas e questões são dados puros; o índice (`indice.gerado.js`) é gerado a partir deles no build — nenhum número da interface é digitado à mão.
- **Offline**: o shell entra no cache na instalação; os conteúdos entram quando o estudante os acessa ou baixa por disciplina em Configurações.
- **Desempenho**: animações só com `transform`/`opacity`, pausadas em aba oculta e reduzidas em aparelhos modestos (medição de frames + `deviceMemory`/`saveData`), `IntersectionObserver` para laboratórios e leitura, lista virtualizada no banco de questões.

## Privacidade

Sem cadastro, sem rastreadores e sem servidor de dados: o histórico de estudo nunca sai do aparelho. O backup é um arquivo JSON que só o estudante controla.

---

Enem é um exame do Inep/MEC. Esta plataforma é independente e não tem vínculo com o Inep. — RNCWEB
