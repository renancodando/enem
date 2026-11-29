// Geografia: tópicos restantes. Espaço como produto da sociedade, sempre com o Brasil no centro.
import { aula, escolha, numero, REF } from './fabrica.js';

const refs = [REF.matrizCH, REF.ibge, REF.ibgeEducA];

export default [
  aula('ge-geologia', {
    titulo: 'Estrutura geológica, relevo e solos',
    duracaoMin: 40,
    resumoCurto: 'Placas tectônicas, agentes internos e externos do relevo, estrutura geológica do Brasil, erosão e conservação dos solos.',
    secoes: [
      { titulo: 'Forças que constroem e destroem', texto: `
A crosta é dividida em **placas tectônicas** que se movem sobre o manto. Nos limites entre placas ocorrem terremotos, vulcões e a formação de cordilheiras (Andes, Himalaia).

- **Agentes internos** (endógenos): tectonismo, vulcanismo, abalos sísmicos — **constroem** o relevo.
- **Agentes externos** (exógenos): chuva, vento, rios, mar, gelo, seres vivos — **desgastam e modelam** (intemperismo e erosão).

:::conexao
O Brasil está no meio da Placa Sul-Americana, longe das bordas: por isso não tem vulcões ativos nem grandes terremotos. Os tremores que ocorrem aqui são de baixa magnitude.
:::

Estrutura geológica brasileira: **escudos cristalinos** (antigos, ricos em minerais metálicos, como o Quadrilátero Ferrífero) e **bacias sedimentares** (ricas em combustíveis fósseis, como o pré-sal).
` },
      { titulo: 'Relevo brasileiro e solos', texto: `
Na classificação de **Jurandyr Ross**, o relevo brasileiro tem três unidades: **planaltos** (desgaste predomina), **planícies** (acúmulo de sedimentos predomina) e **depressões** (rebaixadas por erosão). O relevo é antigo e de altitudes modestas.

**Solos** se formam pelo intemperismo da rocha. Problemas:
- **erosão** e **voçorocas** por desmatamento e manejo inadequado;
- **lixiviação** (chuva remove nutrientes) e **laterização** em climas tropicais;
- **desertificação** em áreas semiáridas;
- **assoreamento** de rios pelos sedimentos erodidos.

Práticas conservacionistas: plantio direto, curvas de nível, terraceamento, rotação de culturas, recomposição de matas ciliares.
` }
    ],
    exercicios: [
      escolha('O Brasil não tem vulcões ativos porque:', ['tem clima tropical', 'está no interior de uma placa tectônica', 'tem relevo muito alto', 'é cercado por oceanos'], 1, 'Longe das bordas, a **Placa Sul-Americana** é estável no território brasileiro.'),
      escolha('A técnica de plantar acompanhando as linhas de mesma altitude para reduzir a erosão é:', ['queimada controlada', 'curva de nível', 'monocultura', 'irrigação por inundação'], 1, 'Plantar em **curvas de nível** freia o escoamento da água.')
    ],
    resumo: ['Placas tectônicas; agentes internos constroem, externos modelam.', 'Escudos cristalinos: minérios; bacias sedimentares: petróleo.', 'Ross: planaltos, planícies, depressões.', 'Erosão, lixiviação, assoreamento; curvas de nível e plantio direto.'],
    flashcards: [['Unidades do relevo na classificação de Ross', 'Planaltos, planícies e depressões.'], ['Onde se encontra o petróleo?', 'Em bacias sedimentares.'], ['Assoreamento', 'Acúmulo de sedimentos no leito dos rios.'], ['Voçoroca', 'Grande erosão em sulcos profundos no solo.']],
    referencias: refs
  }),
  aula('ge-hidrografia', {
    titulo: 'Hidrografia e recursos hídricos',
    duracaoMin: 35,
    resumoCurto: 'Bacias hidrográficas brasileiras, aquíferos, usos da água, crise hídrica e conflitos pelo recurso.',
    secoes: [
      { titulo: 'Bacias e aquíferos', texto: `
O Brasil tem cerca de **12% da água doce superficial** do planeta, mas mal distribuída: a maior parte está na Região Norte, onde vive a menor parcela da população.

| Bacia | Destaques |
|---|---|
| Amazônica | maior do mundo em volume; navegação |
| Tocantins-Araguaia | hidrelétrica de Tucuruí |
| São Francisco | “rio da integração nacional”; atravessa o semiárido; transposição |
| Paraná | maior aproveitamento hidrelétrico (Itaipu) |
| Paraguai | Pantanal |

**Aquíferos** são reservas subterrâneas: o **Guarani** (compartilhado com Argentina, Paraguai e Uruguai) e o **Alter do Chão**, na Amazônia, estão entre os maiores do mundo.
` },
      { titulo: 'Usos e conflitos', texto: `
A **agropecuária irrigada** é o maior consumidor de água no Brasil, seguida do abastecimento urbano e da indústria.

Problemas: poluição por esgoto e agrotóxicos, desmatamento de nascentes, crises hídricas em metrópoles (como a de São Paulo em 2014–2015), conflitos entre irrigação, energia e abastecimento.

:::enem
A Lei das Águas (Lei 9.433/1997) define a água como **bem público e de valor econômico**, com gestão descentralizada por **bacia hidrográfica** e participação dos usuários nos comitês. A **transposição do São Francisco** aparece em questões sobre benefícios ao semiárido e impactos ambientais.
:::
` }
    ],
    exercicios: [
      escolha('Qual setor mais consome água no Brasil?', ['Residencial', 'Industrial', 'Agropecuária irrigada', 'Comércio'], 2, 'A **irrigação** responde pela maior parte das retiradas de água.'),
      escolha('A Lei das Águas estabelece que a gestão dos recursos hídricos deve ocorrer por:', ['município', 'estado', 'bacia hidrográfica', 'empresa privada'], 2, 'A unidade de gestão é a **bacia hidrográfica**, com comitês participativos.')
    ],
    resumo: ['Muita água, mal distribuída (concentrada no Norte).', 'Bacias: Amazônica, São Francisco, Paraná (Itaipu).', 'Aquíferos Guarani e Alter do Chão.', 'Lei 9.433/97: gestão por bacia; irrigação é o maior uso.'],
    flashcards: [['Rio chamado de “rio da integração nacional”', 'São Francisco.'], ['Aquífero compartilhado por Brasil, Argentina, Paraguai e Uruguai', 'Guarani.'], ['Bacia com maior aproveitamento hidrelétrico', 'Bacia do Paraná.']],
    referencias: refs
  }),
  aula('ge-biomas', {
    titulo: 'Domínios morfoclimáticos brasileiros',
    duracaoMin: 35,
    prerequisitos: ['ge-climatologia', 'ge-geologia'],
    resumoCurto: 'A classificação de Aziz Ab’Sáber: relevo + clima + vegetação, faixas de transição e a ocupação econômica de cada domínio.',
    secoes: [
      { titulo: 'A ideia de Ab’Sáber', texto: `
**Domínio morfoclimático** combina relevo, clima, solo, hidrografia e vegetação numa mesma paisagem. Aziz Ab’Sáber identificou seis domínios e **faixas de transição** entre eles:

| Domínio | Paisagem |
|---|---|
| Amazônico | terras baixas florestadas, clima equatorial |
| Cerrado | chapadões, clima tropical com estação seca |
| Mares de morros | Mata Atlântica sobre morros arredondados |
| Caatinga | depressões interplanálticas semiáridas |
| Araucárias | planaltos subtropicais do Sul |
| Pradarias | coxilhas do Pampa gaúcho |

A **Mata dos Cocais** (babaçu e carnaúba, no Maranhão e Piauí) e o **Pantanal** são exemplos de áreas de transição.
` },
      { titulo: 'Ocupação e impactos', texto: `
- **Mares de morros**: onde vive a maior parte da população; deslizamentos em encostas ocupadas.
- **Cerrado**: fronteira agrícola da soja desde os anos 1970 (com correção do solo pela Embrapa).
- **Amazônico**: avanço do “arco do desmatamento” no sul do bioma.
- **Araucárias**: exploração madeireira reduziu a mata a pequenos fragmentos.

:::enem
Questões cruzam domínio, clima e atividade: “mares de morros + chuvas concentradas + ocupação de encostas = deslizamentos”. Faça sempre essa conexão causal.
:::
` }
    ],
    exercicios: [
      escolha('O domínio dos mares de morros está associado originalmente à:', ['Caatinga', 'Mata Atlântica', 'Floresta Amazônica', 'Mata de Araucárias'], 1, 'Morros arredondados cobertos pela **Mata Atlântica**.'),
      escolha('A expansão da soja a partir dos anos 1970 ocorreu principalmente no domínio:', ['das Pradarias', 'do Cerrado', 'da Caatinga', 'dos Mares de morros'], 1, 'Chapadões planos do **Cerrado**, com correção da acidez do solo.')
    ],
    resumo: ['Domínio = relevo + clima + vegetação + solos.', 'Seis domínios de Ab’Sáber e faixas de transição.', 'Cerrado: fronteira agrícola.', 'Mares de morros: deslizamentos em encostas.'],
    flashcards: [['Geógrafo que propôs os domínios morfoclimáticos', 'Aziz Ab’Sáber.'], ['Exemplo de faixa de transição', 'Mata dos Cocais ou Pantanal.'], ['Domínio das coxilhas', 'Pradarias (Pampa).']],
    referencias: [...refs, { texto: 'AB’SÁBER, A. N. Os domínios de natureza no Brasil: potencialidades paisagísticas. São Paulo: Ateliê Editorial.' }]
  }),
  aula('ge-populacao', {
    titulo: 'População: demografia, migrações e transição demográfica',
    duracaoMin: 40,
    resumoCurto: 'Conceitos demográficos, pirâmides etárias, transição demográfica, envelhecimento e fluxos migratórios no Brasil.',
    secoes: [
      { titulo: 'Conceitos e transição', texto: `
- **População absoluta**: total de habitantes. O Brasil é muito **populoso**.
- **Densidade demográfica**: habitantes/km². O Brasil é pouco **povoado** em média, com grande concentração no litoral.
- **Crescimento vegetativo** = natalidade − mortalidade.

**Transição demográfica**: com urbanização, saneamento, vacinas e entrada das mulheres no mercado de trabalho, primeiro cai a mortalidade e depois a natalidade. A taxa de fecundidade brasileira caiu de cerca de 6 filhos por mulher (1960) para menos de 2 hoje.

:::conexao
Fecundidade abaixo de 2,1 (nível de reposição) significa que, no longo prazo, a população tende a parar de crescer e depois diminuir.
:::
` },
      { titulo: 'Pirâmides e migrações', texto: `
A pirâmide etária brasileira está **estreitando a base** e **alargando o topo**: menos crianças, mais idosos. Efeitos: pressão sobre a Previdência e a saúde; fim gradual do **bônus demográfico** (fase em que há muitos adultos em idade ativa).

Migrações internas marcantes:
- Nordeste → Sudeste (industrialização, séculos XX);
- rumo ao Centro-Oeste e Norte (fronteira agrícola, Brasília);
- **êxodo rural** intenso de 1950 a 1980;
- hoje, migrações de retorno e entre cidades médias.

:::enem
Imigração recente (haitianos, venezuelanos) e refugiados aparecem em questões sobre direitos humanos e xenofobia.
:::
` }
    ],
    exercicios: [
      numero('Um país tem natalidade de 14‰ e mortalidade de 7‰. Qual o crescimento vegetativo, em %?', 0.7, '14 − 7 = 7‰ = **0,7%** ao ano.', { unidade: '%', tolerancia: 0.01 }),
      escolha('Uma pirâmide etária de base estreita e topo largo indica:', ['alta natalidade', 'população envelhecida', 'baixa expectativa de vida', 'explosão demográfica'], 1, 'Poucos jovens e muitos idosos: **envelhecimento**.')
    ],
    resumo: ['Populoso ≠ povoado.', 'Transição: cai mortalidade, depois natalidade.', 'Brasil envelhece; fim do bônus demográfico.', 'Êxodo rural e migração Nordeste → Sudeste.'],
    flashcards: [['Taxa de fecundidade de reposição', '≈ 2,1 filhos por mulher.'], ['Bônus demográfico', 'Período com grande proporção de pessoas em idade ativa.'], ['Densidade demográfica', 'População ÷ área.']],
    referencias: refs
  }),
  aula('ge-industrializacao', {
    titulo: 'Industrialização e espaço industrial',
    duracaoMin: 35,
    prerequisitos: ['ge-urbanizacao'],
    resumoCurto: 'Revoluções industriais, industrialização tardia brasileira, concentração e desconcentração industrial e a Indústria 4.0.',
    secoes: [
      { titulo: 'Fases da industrialização brasileira', texto: `
O Brasil teve **industrialização tardia** e dependente:

1. **Até 1930**: indústrias de bens de consumo (tecidos, alimentos), financiadas pelo capital do café.
2. **Era Vargas**: substituição de importações e indústria de base estatal (CSN, Vale, Petrobras).
3. **JK**: bens de consumo duráveis com capital estrangeiro (automóveis no ABC paulista).
4. **Ditadura**: “milagre econômico”, grandes obras, endividamento.
5. **Anos 1990**: abertura comercial e privatizações.

:::enem
O **tripé** da industrialização brasileira: capital estatal (indústria de base), capital privado nacional e capital estrangeiro (multinacionais).
:::
` },
      { titulo: 'Concentração e desconcentração', texto: `
A indústria se concentrou no **Sudeste**, sobretudo em São Paulo, pela infraestrutura, mercado consumidor e mão de obra. Desde os anos 1970 há **desconcentração**: empresas buscam outros estados por **incentivos fiscais** (“guerra fiscal”), salários menores e sindicatos menos atuantes.

A **Indústria 4.0** (automação, robótica, internet das coisas, inteligência artificial) reduz postos de trabalho tradicionais e exige qualificação — tema de questões sobre mundo do trabalho.
` }
    ],
    exercicios: [
      escolha('A chamada “guerra fiscal” entre estados brasileiros se refere a:', ['disputa por impostos federais', 'oferta de incentivos fiscais para atrair indústrias', 'conflitos armados por fronteiras', 'aumento de impostos sobre importações'], 1, 'Estados oferecem **isenções** para atrair fábricas.'),
      escolha('A indústria automobilística se instalou no ABC paulista principalmente no governo:', ['Vargas', 'JK', 'Dutra', 'Collor'], 1, 'O Plano de Metas de **JK** atraiu montadoras estrangeiras.')
    ],
    resumo: ['Industrialização tardia e dependente.', 'Vargas: base estatal; JK: duráveis com capital estrangeiro.', 'Concentração no Sudeste; desconcentração por incentivos.', 'Indústria 4.0 e mundo do trabalho.'],
    flashcards: [['Substituição de importações', 'Produzir internamente o que antes se importava.'], ['Por que ocorre desconcentração industrial?', 'Incentivos fiscais, mão de obra mais barata e menor custo.'], ['Indústria 4.0', 'Automação, IoT, IA e integração digital da produção.']],
    referencias: refs
  }),
  aula('ge-agricultura', {
    titulo: 'Agropecuária e questão agrária',
    duracaoMin: 40,
    resumoCurto: 'Agronegócio e agricultura familiar, concentração fundiária, modernização conservadora, conflitos no campo e reforma agrária.',
    secoes: [
      { titulo: 'Dois modelos', texto: `
- **Agronegócio**: grandes propriedades, alta tecnologia, monoculturas para exportação (soja, milho, carne, café, celulose). Peso enorme na balança comercial.
- **Agricultura familiar**: pequenas propriedades, mão de obra da família, grande participação na produção de alimentos consumidos internamente (mandioca, feijão, leite, hortaliças).

A **Revolução Verde** (máquinas, sementes selecionadas, fertilizantes e agrotóxicos) aumentou a produtividade, mas concentrou terras e expulsou trabalhadores: uma **modernização conservadora**.
` },
      { titulo: 'Terra e conflito', texto: `
O Brasil tem **alta concentração fundiária**: poucos estabelecimentos muito grandes ocupam a maior parte da área agrícola. Raízes históricas: sesmarias, Lei de Terras (1850).

Consequências: êxodo rural, conflitos por terra (grilagem, violência contra camponeses, indígenas e quilombolas), trabalho análogo à escravidão ainda flagrado em fiscalizações.

:::enem
A Constituição exige que a propriedade cumpra **função social**; terras improdutivas podem ser desapropriadas para reforma agrária. Questões também cobram **agroecologia** e sistemas agroflorestais como alternativas sustentáveis.
:::
` }
    ],
    exercicios: [
      escolha('A expressão “modernização conservadora” do campo significa que:', ['a tecnologia redistribuiu terras', 'houve avanço técnico sem mudar a concentração fundiária', 'o campo deixou de usar máquinas', 'a agricultura familiar desapareceu'], 1, 'Modernizou-se a produção **mantendo** a estrutura concentrada de terras.'),
      escolha('A agricultura familiar se destaca por:', ['exportar a maior parte da soja', 'produzir boa parte dos alimentos consumidos no país', 'usar apenas grandes latifúndios', 'não empregar pessoas'], 1, 'Responde por parcela importante da **produção de alimentos** para o mercado interno.')
    ],
    resumo: ['Agronegócio: exportação, tecnologia, monocultura.', 'Agricultura familiar: alimentos do mercado interno.', 'Revolução Verde e modernização conservadora.', 'Concentração fundiária, conflitos e função social da terra.'],
    flashcards: [['Revolução Verde', 'Pacote técnico: máquinas, sementes, fertilizantes e agrotóxicos.'], ['Grilagem', 'Apropriação ilegal de terras com documentos falsos.'], ['Função social da propriedade', 'Princípio constitucional que permite desapropriar terras improdutivas.']],
    referencias: refs
  }),
  aula('ge-energia', {
    titulo: 'Fontes de energia e matriz energética',
    duracaoMin: 35,
    resumoCurto: 'Fontes renováveis e não renováveis, matriz energética × matriz elétrica, hidrelétricas, pré-sal e a transição energética.',
    secoes: [
      { titulo: 'Matriz energética × matriz elétrica', texto: `
- **Matriz energética**: todas as fontes de energia usadas (transporte, indústria, residências…).
- **Matriz elétrica**: só as usadas para gerar **eletricidade**.

O Brasil se destaca: cerca de metade da matriz energética e a grande maioria da matriz **elétrica** vêm de fontes renováveis (hidráulica, biomassa da cana, eólica, solar), segundo a EPE — muito acima da média mundial, dominada por carvão, petróleo e gás.

:::atencao
Não confunda: o petróleo ainda é fonte muito importante da matriz **energética** brasileira (transportes), mesmo com a matriz **elétrica** majoritariamente renovável.
:::
` },
      { titulo: 'Cada fonte, prós e contras', texto: `
| Fonte | Vantagem | Problema |
|---|---|---|
| Hidrelétrica | renovável, barata no longo prazo | alagamentos, deslocamento de populações (Belo Monte), dependência de chuvas |
| Petróleo (pré-sal) | alta densidade energética | emissões, risco de vazamentos |
| Biomassa (etanol, bagaço) | renovável | monocultura, uso do solo |
| Eólica | limpa; Nordeste com ótimos ventos | impacto visual e sobre aves; intermitente |
| Solar | limpa, descentralizada | intermitente, descarte de painéis |
| Nuclear (Angra) | não emite CO₂ na operação | rejeitos radioativos, risco de acidentes |

:::enem
Crises hídricas elevam o uso de **termelétricas** (mais caras e poluentes) — é a lógica das bandeiras tarifárias na conta de luz.
:::
` }
    ],
    exercicios: [
      escolha('A principal fonte da matriz elétrica brasileira é a:', ['nuclear', 'hidráulica', 'carvão mineral', 'petróleo'], 1, 'A geração **hidrelétrica** ainda é a maior parcela.'),
      escolha('Em anos de seca, a conta de luz tende a subir porque:', ['as eólicas param', 'aumenta o uso de termelétricas, mais caras', 'o petróleo acaba', 'as hidrelétricas produzem mais'], 1, 'Com reservatórios baixos, aciona-se **termelétricas**.')
    ],
    resumo: ['Matriz energética ≠ matriz elétrica.', 'Matriz elétrica brasileira: majoritariamente renovável.', 'Hidrelétricas: renováveis com impactos socioambientais.', 'Termelétricas na seca; eólica forte no Nordeste.'],
    flashcards: [['Diferença entre matriz energética e elétrica', 'Energética: todas as fontes; elétrica: só geração de eletricidade.'], ['Região brasileira destaque em energia eólica', 'Nordeste.'], ['Usina hidrelétrica polêmica no Xingu', 'Belo Monte.']],
    referencias: [...refs, { texto: 'EPE — Empresa de Pesquisa Energética: Balanço Energético Nacional', url: 'https://www.epe.gov.br/' }]
  }),
  aula('ge-globalizacao', {
    titulo: 'Globalização, blocos econômicos e fluxos',
    duracaoMin: 35,
    resumoCurto: 'Meio técnico-científico-informacional, multinacionais, divisão internacional do trabalho, blocos econômicos e desigualdades.',
    secoes: [
      { titulo: 'O que é globalização', texto: `
É a intensificação dos **fluxos** de mercadorias, capitais, informações e pessoas pelo mundo, viabilizada por transportes e telecomunicações — o que **Milton Santos** chamou de **meio técnico-científico-informacional**.

Características: empresas **transnacionais** espalham etapas da produção por vários países; mercado financeiro funciona 24 horas; cultura de massa global.

:::atencao
Milton Santos destacou a globalização como **perversa** para muitos: os fluxos são desiguais, e boa parte da população não participa dos benefícios. Integração não significa homogeneização.
:::
` },
      { titulo: 'Blocos econômicos', texto: `
| Bloco | Tipo | Membros (destaques) |
|---|---|---|
| União Europeia | união econômica e monetária (euro) | 27 países |
| Mercosul | união aduaneira (imperfeita) | Brasil, Argentina, Paraguai, Uruguai |
| USMCA (antigo Nafta) | zona de livre comércio | EUA, México, Canadá |
| Asean | cooperação/livre comércio | Sudeste Asiático |

Níveis de integração: zona de livre comércio → união aduaneira (tarifa externa comum) → mercado comum (livre circulação de pessoas e capitais) → união econômica e monetária.

O **BRICS** (Brasil, Rússia, Índia, China, África do Sul e novos membros) é um agrupamento político-econômico, não um bloco com tarifa comum.
` }
    ],
    exercicios: [
      escolha('A tarifa externa comum é característica de:', ['zona de livre comércio', 'união aduaneira', 'cooperação cultural', 'acordo militar'], 1, 'Na **união aduaneira**, os membros cobram a mesma tarifa de países de fora.'),
      escolha('O conceito de “meio técnico-científico-informacional” é de:', ['Aziz Ab’Sáber', 'Milton Santos', 'Josué de Castro', 'Celso Furtado'], 1, 'Formulado por **Milton Santos**.')
    ],
    resumo: ['Globalização: fluxos de mercadorias, capitais, informação e pessoas.', 'Meio técnico-científico-informacional (Milton Santos).', 'Níveis: livre comércio → união aduaneira → mercado comum → união monetária.', 'Mercosul: união aduaneira imperfeita.'],
    flashcards: [['Moeda comum da União Europeia', 'Euro.'], ['Membros fundadores do Mercosul', 'Brasil, Argentina, Paraguai e Uruguai.'], ['Transnacional', 'Empresa com produção e atuação em vários países.']],
    referencias: [...refs, { texto: 'SANTOS, M. Por uma outra globalização. Rio de Janeiro: Record.' }]
  }),
  aula('ge-geopolitica', {
    titulo: 'Geopolítica e conflitos contemporâneos',
    duracaoMin: 35,
    prerequisitos: ['ge-globalizacao'],
    resumoCurto: 'Ordem mundial multipolar, conflitos por território, recursos e identidade, refugiados e organismos internacionais.',
    secoes: [
      { titulo: 'Da bipolaridade à multipolaridade', texto: `
Depois da Guerra Fria (bipolar), os EUA viveram uma fase de hegemonia; hoje se fala em ordem **multipolar**, com China, União Europeia, Rússia, Índia e outros polos de poder.

Organismos: **ONU** (Conselho de Segurança com 5 membros permanentes com poder de veto: EUA, Rússia, China, Reino Unido, França), OMC, FMI, Banco Mundial, OTAN.

:::conexao
O Brasil reivindica há anos um assento permanente no Conselho de Segurança, e atua em missões de paz (como a do Haiti).
:::
` },
      { titulo: 'Causas dos conflitos', texto: `
- **Territoriais e nacionais**: Israel × Palestina, Rússia × Ucrânia, Caxemira (Índia × Paquistão).
- **Étnicos e religiosos**: Ruanda (1994), Bálcãs nos anos 1990, curdos (povo sem Estado, dividido entre Turquia, Síria, Iraque e Irã).
- **Recursos**: petróleo no Oriente Médio, água (rios Jordão, Nilo, Tigre-Eufrates), minerais na África.
- Fronteiras artificiais herdadas do colonialismo.

**Refugiados**: pessoas forçadas a deixar seu país por perseguição ou guerra; têm proteção internacional (Convenção de 1951, ACNUR). O número de deslocados forçados no mundo bateu recordes na última década.

:::enem
Questões de geopolítica pedem relação de **causa**: identifique se o motivo central é território, recurso, identidade ou herança colonial.
:::
` }
    ],
    exercicios: [
      escolha('Os curdos são frequentemente citados como exemplo de:', ['bloco econômico', 'nação sem Estado próprio', 'país membro do Conselho de Segurança', 'potência nuclear'], 1, 'Povo com identidade própria dividido entre vários países: **nação sem Estado**.'),
      escolha('Os membros permanentes do Conselho de Segurança da ONU têm:', ['mandato de 2 anos', 'poder de veto', 'presidência fixa', 'direito exclusivo de comércio'], 1, 'Os cinco permanentes têm **poder de veto**.')
    ],
    resumo: ['Ordem mundial multipolar.', 'Conselho de Segurança: 5 permanentes com veto.', 'Conflitos por território, identidade, recursos e herança colonial.', 'Refugiados: Convenção de 1951 e ACNUR.'],
    flashcards: [['Membros permanentes do Conselho de Segurança', 'EUA, Rússia, China, Reino Unido e França.'], ['Órgão da ONU para refugiados', 'ACNUR.'], ['Ordem multipolar', 'Vários centros de poder no sistema internacional.']],
    referencias: refs
  }),
  aula('ge-ambiental', {
    titulo: 'Questões ambientais e sustentabilidade',
    duracaoMin: 35,
    resumoCurto: 'Mudanças climáticas, conferências internacionais, problemas urbanos e rurais e o conceito de desenvolvimento sustentável.',
    secoes: [
      { titulo: 'Conferências e acordos', texto: `
| Ano | Evento | Resultado |
|---|---|---|
| 1972 | Estocolmo | primeira grande conferência ambiental da ONU |
| 1987 | Relatório Brundtland | conceito de desenvolvimento sustentável |
| 1992 | Rio-92 (Eco-92) | Agenda 21, convenções do clima e da biodiversidade |
| 1997 | Protocolo de Kyoto | metas de redução para países desenvolvidos |
| 2015 | Acordo de Paris | limitar o aquecimento a bem menos de 2 °C, metas nacionais (NDCs) |
| 2015 | Agenda 2030 | 17 Objetivos de Desenvolvimento Sustentável (ODS) |

O princípio das **responsabilidades comuns, porém diferenciadas** reconhece que os países industrializados emitiram mais historicamente.
` },
      { titulo: 'Problemas e soluções', texto: `
Urbanos: ilhas de calor, poluição do ar, enchentes por impermeabilização, lixo. Rurais: desmatamento, queimadas, erosão, agrotóxicos.

Mecanismos: **mercado de carbono**, pagamento por serviços ambientais, unidades de conservação, licenciamento ambiental, código florestal (reserva legal e APPs), fiscalização por satélite (INPE).

:::enem
A crítica clássica: “desenvolvimento sustentável” pode virar slogan se não mudar padrões de consumo e produção. Alternativas equilibradas, que conciliam economia, sociedade e ambiente, costumam ser as corretas.
:::
` }
    ],
    exercicios: [
      escolha('O conceito de desenvolvimento sustentável foi difundido pelo:', ['Protocolo de Kyoto', 'Relatório Brundtland', 'Acordo de Paris', 'Tratado de Tordesilhas'], 1, '“Nosso Futuro Comum”, o **Relatório Brundtland** (1987).'),
      escolha('A impermeabilização do solo urbano contribui principalmente para:', ['aumento da infiltração', 'enchentes', 'redução da temperatura', 'melhoria do lençol freático'], 1, 'Menos infiltração, mais escoamento superficial: **enchentes**.')
    ],
    resumo: ['Estocolmo 72, Brundtland 87, Rio-92, Kyoto 97, Paris 2015.', 'Responsabilidades comuns, porém diferenciadas.', 'Urbanos: ilhas de calor, enchentes; rurais: desmatamento, queimadas.', 'Mercado de carbono, UCs, Código Florestal.'],
    flashcards: [['Agenda 21', 'Plano de ação aprovado na Rio-92.'], ['Meta central do Acordo de Paris', 'Limitar o aquecimento global a bem menos de 2 °C.'], ['Ilha de calor', 'Temperatura mais alta em áreas urbanas densas.']],
    referencias: refs
  })
];
// RNCWEB
