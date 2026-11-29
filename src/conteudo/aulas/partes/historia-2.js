// História: tópicos restantes. Processo, sujeitos e permanências — não lista de datas. RNCWEB
import { aula, escolha, REF } from './fabrica.js';

const refsBr = [REF.matrizCH, REF.fausto, REF.schwarcz];
const refsGeral = [REF.matrizCH, REF.hobsbawm];

export default [
  aula('hi-antiga', {
    titulo: 'Antiguidade: Grécia, Roma e outras sociedades antigas',
    duracaoMin: 40,
    resumoCurto: 'Democracia ateniense e seus limites, República e Império romanos, herança jurídica e as sociedades antigas além da Europa.',
    secoes: [
      { titulo: 'Grécia: a pólis e a democracia', texto: `
As cidades-Estado gregas (**pólis**) eram independentes. Em Atenas, no século V a.C., surgiu a **democracia direta**: os cidadãos votavam pessoalmente nas assembleias.

:::atencao Democracia para quem?
Eram cidadãos apenas homens adultos, livres, filhos de atenienses. **Mulheres, estrangeiros (metecos) e escravizados** — a maioria da população — estavam excluídos. Questões do Enem exploram justamente essa diferença entre a democracia antiga e a atual.
:::

Esparta, ao contrário, era oligárquica e militarista. Dos gregos herdamos também a filosofia, o teatro, a ideia de cidadania e os Jogos Olímpicos.
` },
      { titulo: 'Roma e o mundo antigo além da Europa', texto: `
Roma passou por **Monarquia**, **República** (Senado dominado pelos patrícios; lutas dos plebeus por direitos, como a Lei das Doze Tábuas e os tribunos da plebe) e **Império**, que se expandiu pelo Mediterrâneo com base em conquistas e trabalho escravo.

Heranças: o **direito romano** (base de muitos códigos civis, inclusive o brasileiro), o latim (origem do português) e a organização urbana.

:::conexao
Antiguidade não é só Grécia e Roma: Egito (escrita hieroglífica, Estado teocrático ligado ao Nilo), Mesopotâmia (Código de Hamurábi, escrita cuneiforme), reinos de Kush e Axum na África, China e os povos da América (como Caral, no Peru) também construíram Estados complexos.
:::
` }
    ],
    exercicios: [
      escolha('A democracia ateniense do século V a.C. diferia da democracia atual principalmente por:', ['permitir o voto feminino', 'excluir mulheres, estrangeiros e escravizados da cidadania', 'ser representativa, com deputados eleitos', 'não ter assembleias'], 1, 'A cidadania era **restrita** a homens livres atenienses; a maioria não votava.'),
      escolha('Uma das principais heranças romanas para o Brasil é:', ['o sistema de castas', 'o direito civil', 'a monarquia absolutista', 'a escrita cuneiforme'], 1, 'O **direito romano** influenciou profundamente o direito civil brasileiro.')
    ],
    resumo: ['Pólis: cidades-Estado independentes.', 'Democracia ateniense: direta e excludente.', 'Roma: Monarquia, República, Império; direito romano.', 'Antiguidade inclui Egito, Mesopotâmia, Kush, China e Américas.'],
    flashcards: [['Quem era cidadão em Atenas?', 'Homens adultos, livres e filhos de atenienses.'], ['Lei das Doze Tábuas', 'Primeira legislação escrita romana, conquista dos plebeus.'], ['Código de Hamurábi', 'Conjunto de leis da Mesopotâmia (“olho por olho”).']],
    referencias: refsGeral
  }),
  aula('hi-medieval', {
    titulo: 'Idade Média: feudalismo, Igreja e Islã',
    duracaoMin: 40,
    prerequisitos: ['hi-antiga'],
    resumoCurto: 'Sociedade feudal, poder da Igreja, Cruzadas, o mundo islâmico e o renascimento comercial e urbano.',
    secoes: [
      { titulo: 'Feudalismo e Igreja', texto: `
Após a desagregação do Império Romano do Ocidente (século V), a Europa ocidental se ruralizou. O **feudalismo** se baseava na terra:

- **Suseranos e vassalos**: nobres trocavam terras (feudos) por fidelidade e serviço militar.
- **Servos**: presos à terra, deviam obrigações ao senhor (corveia — trabalho nas terras do senhor; talha — parte da produção).
- A sociedade era vista em três ordens: os que **rezam** (clero), os que **lutam** (nobreza) e os que **trabalham** (camponeses).

A **Igreja Católica** era a instituição mais poderosa: controlava saberes, legitimava reis e tinha muitas terras.
` },
      { titulo: 'Islã, Cruzadas e mudanças', texto: `
O **Islã** surgiu no século VII, na Península Arábica, com Maomé. O mundo islâmico se estendeu da Península Ibérica à Ásia e preservou e ampliou a ciência antiga (álgebra, astronomia, medicina, algarismos indo-arábicos).

As **Cruzadas** (séculos XI–XIII) foram expedições militares cristãs ao Oriente Próximo. Entre os efeitos, reabriram rotas comerciais no Mediterrâneo.

A partir do século XI: **renascimento comercial e urbano**, feiras, burgos e a burguesia. No século XIV, a **Peste Negra** matou parte enorme da população europeia e aprofundou a crise do sistema feudal.

:::enem
Questões costumam usar fontes (iluminuras, trechos de crônicas) para perguntar sobre a ordem social trifuncional ou o papel da Igreja. Fuja de alternativas que chamam todo o período de “Idade das Trevas”: houve universidades, catedrais e intensa troca cultural.
:::
` }
    ],
    exercicios: [
      escolha('A corveia, no feudalismo, era:', ['um imposto sobre o comércio', 'o trabalho gratuito do servo nas terras do senhor', 'uma cerimônia religiosa', 'o voto dos vassalos'], 1, 'Era a obrigação de **trabalhar alguns dias nas terras senhoriais**.'),
      escolha('Uma contribuição do mundo islâmico medieval foi:', ['a imprensa de tipos móveis', 'a difusão dos algarismos indo-arábicos e da álgebra', 'o fim do comércio no Mediterrâneo', 'a criação do feudalismo'], 1, 'Os árabes difundiram os **algarismos indo-arábicos** e desenvolveram a álgebra.')
    ],
    resumo: ['Feudalismo: terra, suserania e vassalagem, servidão.', 'Três ordens: clero, nobreza, camponeses.', 'Islã preservou e ampliou a ciência antiga.', 'Cruzadas e renascimento comercial; Peste Negra.'],
    flashcards: [['Talha', 'Parte da produção do servo entregue ao senhor.'], ['Quando surgiu o Islã?', 'Século VII, na Península Arábica.'], ['O que foi o renascimento comercial?', 'Retomada do comércio, das feiras e das cidades a partir do século XI.']],
    referencias: refsGeral
  }),
  aula('hi-moderna', {
    titulo: 'Idade Moderna: Renascimento, Reformas e absolutismo',
    duracaoMin: 40,
    prerequisitos: ['hi-medieval'],
    resumoCurto: 'Humanismo, Reforma Protestante e Contrarreforma, Estados absolutistas, mercantilismo e as Grandes Navegações.',
    secoes: [
      { titulo: 'Renascimento e Reformas', texto: `
O **Renascimento** (séculos XIV–XVI) valorizou o ser humano (**antropocentrismo**), a razão e a observação, inspirando-se na Antiguidade clássica. Leonardo da Vinci, Michelangelo, Galileu.

A **Reforma Protestante** (1517, Lutero) criticou a venda de indulgências e defendeu a salvação pela fé e a leitura da Bíblia pelos fiéis. Surgiram o luteranismo, o calvinismo (predestinação, valorização do trabalho) e o anglicanismo.

A **Contrarreforma** católica respondeu com o Concílio de Trento, a Companhia de Jesus (jesuítas, importantes na colonização do Brasil) e o fortalecimento da Inquisição.

:::conexao
A imprensa de Gutenberg (c. 1450) acelerou a circulação de ideias e foi decisiva para a Reforma.
:::
` },
      { titulo: 'Absolutismo, mercantilismo e navegações', texto: `
Os **Estados nacionais** centralizaram o poder nas mãos dos reis. No **absolutismo**, o rei concentrava os poderes — justificado pelo direito divino (Bossuet) ou pela necessidade de ordem (Hobbes). “O Estado sou eu” é atribuído a Luís XIV.

O **mercantilismo** era a política econômica desses Estados: acumular metais (metalismo), exportar mais que importar (balança favorável), protecionismo e **exploração colonial** (pacto colonial: colônia só comercia com a metrópole).

As **Grandes Navegações** (Portugal e Espanha à frente) buscavam rotas para as especiarias e levaram à conquista da América — com o genocídio de povos indígenas e o início do tráfico atlântico de africanos escravizados.
` }
    ],
    exercicios: [
      escolha('O pacto colonial determinava que a colônia:', ['podia comerciar com qualquer país', 'só podia comerciar com a metrópole', 'era independente economicamente', 'não pagava impostos'], 1, 'Exclusivo metropolitano: comércio **somente com a metrópole**.'),
      escolha('A crítica de Lutero que deu início à Reforma tinha como alvo principal:', ['a imprensa', 'a venda de indulgências', 'o Islã', 'o mercantilismo'], 1, 'As 95 teses atacavam a **venda de indulgências**.')
    ],
    resumo: ['Renascimento: antropocentrismo e razão.', 'Reforma (1517) e Contrarreforma (Trento, jesuítas).', 'Absolutismo e direito divino.', 'Mercantilismo e pacto colonial; navegações e conquista.'],
    flashcards: [['Antropocentrismo', 'O ser humano no centro das preocupações.'], ['Princípio calvinista', 'Predestinação.'], ['Metalismo', 'Riqueza medida pelo acúmulo de metais preciosos.']],
    referencias: refsGeral
  }),
  aula('hi-africa', {
    titulo: 'Áfricas: reinos, diáspora e escravidão atlântica',
    duracaoMin: 40,
    resumoCurto: 'Reinos africanos antes da colonização, funcionamento do tráfico atlântico, resistência e a herança africana no Brasil.',
    secoes: [
      { titulo: 'Muito antes do tráfico', texto: `
A África tem histórias diversas e longas: o **Egito** e **Kush**, o reino cristão de **Axum**, os impérios do **Mali** (com Mansa Musa e a cidade de Tombuctu, centro de saber islâmico) e **Songai**, o **Reino do Congo**, os Iorubás de Ifé e Oyó, o Grande Zimbábue.

:::atencao
Fuja da visão de uma África “sem história” ou homogênea. É um continente com Estados, cidades, comércio de longa distância, escrita e tradições orais sofisticadas. A Lei 10.639/2003 tornou obrigatório o ensino de história e cultura afro-brasileira e africana.
:::
` },
      { titulo: 'Tráfico atlântico e diáspora', texto: `
Entre os séculos XVI e XIX, cerca de **12 milhões** de africanos foram embarcados à força para as Américas; o Brasil recebeu a maior parcela — algo em torno de 40%. O comércio envolvia mercadores europeus, americanos e elites africanas, e a travessia (nos “tumbeiros”) tinha mortalidade altíssima.

Resistência: fugas, **quilombos** (Palmares, com Zumbi e Dandara), revoltas (como a dos Malês, em Salvador, 1835), sabotagem, preservação de religiões, línguas e laços familiares.

:::enem
A herança africana está na língua (palavras como samba, quitanda, caçula), na religião (candomblé, umbanda), na culinária, na música e na formação social — e também no **racismo estrutural** que se seguiu à escravidão.
:::
` }
    ],
    exercicios: [
      escolha('Tombuctu, no Império do Mali, destacou-se como:', ['porto de embarque para a Europa', 'centro comercial e de estudos islâmicos', 'colônia portuguesa', 'capital do Egito'], 1, 'Tombuctu tinha mesquitas, bibliotecas e escolas: **centro de saber**.'),
      escolha('Os quilombos foram:', ['aldeamentos jesuíticos', 'comunidades de resistência formadas por escravizados fugidos', 'feitorias portuguesas na África', 'navios do tráfico'], 1, 'Quilombos eram **comunidades de resistência** — Palmares durou quase um século.')
    ],
    resumo: ['África: reinos e impérios complexos (Mali, Congo, Axum…).', 'Brasil recebeu a maior parte dos africanos escravizados.', 'Resistência: quilombos, revoltas, cultura.', 'Herança africana e racismo estrutural.'],
    flashcards: [['Líderes de Palmares', 'Zumbi e Dandara.'], ['Revolta dos Malês', 'Levante de africanos muçulmanos em Salvador, 1835.'], ['Lei 10.639/2003', 'Ensino obrigatório de história e cultura afro-brasileira e africana.']],
    referencias: [REF.matrizCH, REF.schwarcz, { texto: 'UNESCO — História Geral da África (8 volumes, edição em português)', url: 'https://www.unesco.org/pt' }]
  }),
  aula('hi-indigenas', {
    titulo: 'Povos indígenas: história, resistência e direitos',
    duracaoMin: 35,
    resumoCurto: 'Diversidade dos povos originários, impactos da colonização, resistência e os direitos garantidos pela Constituição de 1988.',
    secoes: [
      { titulo: 'Diversidade e colonização', texto: `
Quando os portugueses chegaram, viviam no atual território brasileiro milhões de indígenas, de centenas de povos e línguas (troncos Tupi, Macro-Jê, famílias Aruak, Karib e outras). Hoje o Brasil tem mais de 300 povos e mais de 270 línguas indígenas, segundo o IBGE.

A colonização trouxe **epidemias** (varíola, sarampo), **escravização**, guerras e a catequese jesuítica nos **aldeamentos**. A população indígena caiu drasticamente.

:::atencao
Indígenas não foram “passivos” nem “desapareceram”: resistiram com guerras (Confederação dos Tamoios), fugas, alianças estratégicas e preservação cultural — e continuam presentes, inclusive nas cidades.
:::
` },
      { titulo: 'Direitos e questões atuais', texto: `
A **Constituição de 1988** (art. 231) reconhece aos indígenas sua organização social, costumes, línguas, crenças e os **direitos originários sobre as terras que tradicionalmente ocupam**, cabendo à União demarcá-las e protegê-las.

Questões atuais: demarcação de terras (incluindo o debate jurídico sobre o “marco temporal”), invasões por garimpo ilegal e grilagem, saúde indígena, educação bilíngue.

:::enem
Terras indígenas estão entre as áreas mais preservadas da Amazônia. Questões relacionam direitos indígenas, conservação ambiental e conflitos fundiários.
:::
` }
    ],
    exercicios: [
      escolha('A Constituição de 1988 reconhece aos povos indígenas:', ['a tutela permanente do Estado sobre suas vidas', 'direitos originários sobre as terras tradicionalmente ocupadas', 'a obrigação de integração à sociedade nacional', 'apenas o direito a reservas temporárias'], 1, 'O art. 231 fala em **direitos originários** às terras tradicionalmente ocupadas.'),
      escolha('A principal causa da queda demográfica indígena nos primeiros séculos de colonização foi:', ['migração para a Europa', 'epidemias, guerras e escravização', 'catástrofes naturais', 'baixa natalidade voluntária'], 1, 'Doenças trazidas pelos europeus, guerras e escravização: **combinação devastadora**.')
    ],
    resumo: ['Centenas de povos e línguas antes e depois de 1500.', 'Colonização: epidemias, escravização, aldeamentos.', 'Resistência contínua.', 'CF/88, art. 231: direitos originários sobre as terras.'],
    flashcards: [['Artigo da CF/88 sobre direitos indígenas', 'Art. 231.'], ['Aldeamentos', 'Reduções organizadas pelos jesuítas para catequizar indígenas.'], ['Confederação dos Tamoios', 'Aliança indígena contra os portugueses no século XVI.']],
    referencias: [REF.matrizCH, REF.constituicao, REF.ibge]
  }),
  aula('hi-iluminismo', {
    titulo: 'Iluminismo e revoluções burguesas',
    duracaoMin: 40,
    prerequisitos: ['hi-moderna'],
    resumoCurto: 'Ideias iluministas, Revolução Inglesa, Independência dos EUA, Revolução Francesa e a Revolução Haitiana.',
    secoes: [
      { titulo: 'As ideias', texto: `
O **Iluminismo** (século XVIII) defendeu a razão contra o absolutismo e os privilégios:

- **Locke**: direitos naturais (vida, liberdade, propriedade) e direito de resistência ao governo tirano.
- **Montesquieu**: separação dos poderes (Executivo, Legislativo, Judiciário).
- **Rousseau**: soberania popular e vontade geral.
- **Voltaire**: liberdade de expressão e tolerância religiosa.
- **Adam Smith**: liberalismo econômico, crítica ao mercantilismo.

:::conexao
A separação dos três poderes da Constituição brasileira vem direto de Montesquieu.
:::
` },
      { titulo: 'As revoluções', texto: `
- **Revolução Inglesa** (século XVII): limitou o poder real; a Revolução Gloriosa (1688) e a Declaração de Direitos (1689) estabeleceram a monarquia parlamentar.
- **Independência dos EUA** (1776): primeira colônia a se libertar na América, com uma república inspirada em ideias iluministas — mas que manteve a escravidão.
- **Revolução Francesa** (1789): queda da Bastilha, fim dos privilégios feudais, **Declaração dos Direitos do Homem e do Cidadão**, lema “Liberdade, Igualdade, Fraternidade”. Fases: monarquia constitucional, república jacobina (Terror), Diretório e ascensão de Napoleão.
- **Revolução Haitiana** (1791–1804): escravizados derrotaram o domínio francês e criaram a primeira república negra e o primeiro país a abolir a escravidão nas Américas. Assustou as elites escravistas, inclusive no Brasil.

:::atencao
Olympe de Gouges escreveu a Declaração dos Direitos da Mulher e da Cidadã (1791), mostrando que os “direitos do homem” excluíam as mulheres. Foi guilhotinada em 1793.
:::
` }
    ],
    exercicios: [
      escolha('A ideia de separar Executivo, Legislativo e Judiciário é associada a:', ['Hobbes', 'Montesquieu', 'Bossuet', 'Maquiavel'], 1, '**Montesquieu**, em “O Espírito das Leis” (1748).'),
      escolha('A Revolução Haitiana foi singular porque:', ['manteve a escravidão', 'foi liderada por escravizados e aboliu a escravidão', 'restaurou o domínio francês', 'foi uma revolução industrial'], 1, 'Foi a revolta de **escravizados** que fundou um país livre da escravidão.')
    ],
    resumo: ['Iluminismo: razão, direitos naturais, separação de poderes.', 'Revolução Gloriosa: monarquia parlamentar.', 'EUA (1776) e França (1789).', 'Haiti: primeira república negra; abolição.'],
    flashcards: [['Lema da Revolução Francesa', 'Liberdade, Igualdade, Fraternidade.'], ['Quem defendeu a soberania popular e a vontade geral?', 'Rousseau.'], ['Declaração de 1789', 'Declaração dos Direitos do Homem e do Cidadão.']],
    referencias: refsGeral
  }),
  aula('hi-independencia', {
    titulo: 'Independência do Brasil e Primeiro Reinado',
    duracaoMin: 35,
    prerequisitos: ['hi-colonia'],
    resumoCurto: 'Vinda da Corte, revoltas coloniais, o processo de 1822, a Constituição de 1824 e a abdicação de D. Pedro I.',
    secoes: [
      { titulo: 'Das revoltas à Independência', texto: `
Antes de 1822 houve movimentos contra a dominação portuguesa: **Inconfidência Mineira** (1789, elite mineira, influência iluminista) e **Conjuração Baiana** (1798, com participação popular e de negros, defendia o fim da escravidão).

Em 1808, fugindo de Napoleão, a **Corte portuguesa veio para o Rio**. Medidas: abertura dos portos às nações amigas, criação do Banco do Brasil, imprensa, instituições culturais. Em 1815, o Brasil virou Reino Unido a Portugal e Algarves.

A Revolução do Porto (1820) exigiu a volta de D. João VI e a recolonização. D. Pedro ficou (**Dia do Fico**, 1822) e proclamou a Independência em 7 de setembro de 1822.

:::atencao
A Independência não foi um grito pacífico: houve **guerras** na Bahia (2 de julho de 1823), no Pará, no Maranhão e na Cisplatina. E o novo país manteve a **monarquia**, o latifúndio e a escravidão.
:::
` },
      { titulo: 'Primeiro Reinado (1822–1831)', texto: `
D. Pedro I dissolveu a Assembleia Constituinte e **outorgou** a **Constituição de 1824**, que criou o **Poder Moderador** (exclusivo do imperador, acima dos outros três) e o voto **censitário** (por renda).

Crises: Confederação do Equador (1824, Pernambuco, republicana e reprimida duramente), perda da Cisplatina (Uruguai, 1828), problemas econômicos e disputas pela sucessão em Portugal. D. Pedro I **abdicou** em 1831 em favor do filho de 5 anos.
` }
    ],
    exercicios: [
      escolha('O Poder Moderador, previsto na Constituição de 1824, era exercido:', ['pelo Senado', 'pelo imperador', 'pelo povo em plebiscito', 'pelo Judiciário'], 1, 'Era exclusivo do **imperador**, que podia interferir nos demais poderes.'),
      escolha('A Conjuração Baiana (1798) se distinguiu da Inconfidência Mineira por:', ['ser só de elite', 'ter ampla participação popular e defender o fim da escravidão', 'apoiar Portugal', 'não ter repressão'], 1, 'Teve alfaiates, soldados e escravizados, e propunha **igualdade e abolição**.')
    ],
    resumo: ['Inconfidência (1789) e Conjuração Baiana (1798).', '1808: Corte no Rio, abertura dos portos.', 'Independência com guerras e manutenção da escravidão.', 'Constituição de 1824: Poder Moderador e voto censitário.'],
    flashcards: [['Ano da abertura dos portos', '1808.'], ['Voto censitário', 'Direito de voto condicionado à renda.'], ['Data da Independência na Bahia', '2 de julho de 1823.']],
    referencias: refsBr
  }),
  aula('hi-imperio', {
    titulo: 'Regências e Segundo Reinado',
    duracaoMin: 40,
    prerequisitos: ['hi-independencia'],
    resumoCurto: 'Revoltas regenciais, Golpe da Maioridade, café, Guerra do Paraguai, Lei de Terras e a crise da monarquia.',
    secoes: [
      { titulo: 'Período Regencial (1831–1840)', texto: `
Com D. Pedro II criança, o país foi governado por regentes. Foi um período de grande instabilidade e revoltas provinciais:

| Revolta | Local | Destaque |
|---|---|---|
| Cabanagem | Pará | forte participação popular, indígena e mestiça |
| Sabinada | Bahia | república provisória |
| Balaiada | Maranhão | sertanejos e escravizados (Cosme Bento) |
| Farroupilha | RS e SC | elites pecuaristas, durou 10 anos |
| Malês | Salvador | africanos muçulmanos escravizados |

O **Golpe da Maioridade** (1840) antecipou a coroação de D. Pedro II, aos 14 anos, para tentar pacificar o país.
` },
      { titulo: 'Segundo Reinado (1840–1889)', texto: `
- **Café**: no Vale do Paraíba e depois no Oeste Paulista tornou-se o principal produto de exportação.
- **Lei de Terras (1850)**: terras só podiam ser obtidas por **compra** — dificultou o acesso de ex-escravizados e imigrantes pobres à terra. No mesmo ano, a **Lei Eusébio de Queirós** proibiu o tráfico negreiro.
- **Imigração** europeia para substituir o trabalho escravizado (sistema de parceria e depois colonato).
- **Guerra do Paraguai** (1864–1870): Brasil, Argentina e Uruguai contra o Paraguai; fortaleceu o Exército.

Crise da monarquia: abolição (1888) afastou os escravistas; conflitos com a Igreja e com o Exército; avanço do republicanismo. Em 15 de novembro de 1889, golpe militar proclamou a República.
` }
    ],
    exercicios: [
      escolha('A Lei de Terras de 1850 teve como efeito:', ['distribuir terras aos ex-escravizados', 'tornar a compra o único meio de acesso à terra', 'abolir o latifúndio', 'criar a reforma agrária'], 1, 'Ao exigir **compra**, dificultou o acesso dos pobres e libertos à terra.'),
      escolha('A revolta regencial mais longa, liderada por elites gaúchas, foi a:', ['Cabanagem', 'Balaiada', 'Farroupilha', 'Sabinada'], 2, 'A **Farroupilha** durou de 1835 a 1845.')
    ],
    resumo: ['Regências: Cabanagem, Sabinada, Balaiada, Farroupilha, Malês.', 'Golpe da Maioridade (1840).', '1850: Lei de Terras e Lei Eusébio de Queirós.', 'Café, imigração, Guerra do Paraguai; queda em 1889.'],
    flashcards: [['Lei que proibiu o tráfico negreiro (1850)', 'Lei Eusébio de Queirós.'], ['Golpe da Maioridade', 'Antecipação da maioridade de D. Pedro II em 1840.'], ['Revolta regencial no Pará com forte participação popular', 'Cabanagem.']],
    referencias: refsBr
  }),
  aula('hi-abolicao', {
    titulo: 'Abolição e pós-abolição',
    duracaoMin: 35,
    prerequisitos: ['hi-imperio'],
    resumoCurto: 'Leis graduais, movimento abolicionista, protagonismo negro, a Lei Áurea e a ausência de reparação.',
    secoes: [
      { titulo: 'Um processo lento e disputado', texto: `
| Lei | Ano | Conteúdo |
|---|---|---|
| Eusébio de Queirós | 1850 | proíbe o tráfico atlântico |
| Ventre Livre | 1871 | filhos de escravizadas nascem livres (mas ficavam sob tutela do senhor) |
| Sexagenários | 1885 | liberta maiores de 60 anos (poucos chegavam a essa idade) |
| Áurea | 1888 | abolição |

O Brasil foi o **último país das Américas** a abolir a escravidão.

O fim não foi “presente” da princesa: houve **luta** — fugas em massa, quilombos (como o do Jabaquara), juristas como **Luiz Gama** (que libertou centenas nos tribunais), jornalistas como **José do Patrocínio**, **André Rebouças**, jangadeiros do Ceará que se recusaram a transportar escravizados (Ceará aboliu em 1884).
` },
      { titulo: 'Liberdade sem reparação', texto: `
A Lei Áurea tinha dois artigos e **nenhuma medida** de integração: sem terra, sem indenização aos libertos, sem educação. Ao mesmo tempo, o Estado incentivava a imigração europeia, inclusive com ideias de “branqueamento” da população.

:::enem
Essa ausência de políticas está na raiz de desigualdades raciais persistentes — renda, escolaridade, moradia, violência. Questões relacionam o pós-abolição a políticas atuais como as **cotas** e a criminalização do racismo (Lei 7.716/1989).
:::
` }
    ],
    exercicios: [
      escolha('A Lei do Ventre Livre (1871) estabelecia que:', ['todos os escravizados seriam libertos', 'os filhos de escravizadas nasceriam livres', 'o tráfico seria proibido', 'idosos seriam libertos'], 1, 'Os **filhos** nasceriam livres, mas podiam ficar sob tutela do senhor até os 21 anos.'),
      escolha('Uma crítica historiográfica à Lei Áurea é que ela:', ['foi aprovada cedo demais', 'não previu nenhuma medida de integração dos libertos', 'indenizou os ex-escravizados', 'proibiu a imigração'], 1, 'Sem terra, educação ou trabalho garantidos, os libertos foram **abandonados à própria sorte**.')
    ],
    resumo: ['Leis graduais: 1850, 1871, 1885, 1888.', 'Último país das Américas a abolir.', 'Protagonismo negro: Luiz Gama, Rebouças, Patrocínio, fugas.', 'Abolição sem reparação → desigualdade racial.'],
    flashcards: [['Advogado negro que libertou centenas de escravizados', 'Luiz Gama.'], ['Primeira província a abolir a escravidão', 'Ceará (1884).'], ['Lei dos Sexagenários', 'Saraiva-Cotegipe, 1885.']],
    referencias: refsBr
  }),
  aula('hi-republica-velha', {
    titulo: 'Primeira República: oligarquias e revoltas',
    duracaoMin: 40,
    prerequisitos: ['hi-abolicao'],
    resumoCurto: 'Coronelismo, política dos governadores, café com leite e as revoltas do campo e da cidade.',
    secoes: [
      { titulo: 'Como o poder funcionava', texto: `
A Constituição de 1891 criou o voto **aberto** e excluiu analfabetos e mulheres. O resultado foi um sistema controlado por oligarquias:

- **Coronelismo**: grandes proprietários controlavam votos locais (**voto de cabresto**), trocando favores e usando violência.
- **Política dos governadores**: o presidente apoiava as oligarquias estaduais, que garantiam bancadas fiéis no Congresso.
- **Café com leite**: alternância (com exceções) entre São Paulo e Minas na presidência.
- Políticas de valorização do café (Convênio de Taubaté, 1906): o governo comprava excedentes para segurar o preço.
` },
      { titulo: 'Revoltas e mudanças', texto: `
| Revolta | Onde | Motivo |
|---|---|---|
| Canudos (1896–97) | sertão da Bahia | comunidade de Antônio Conselheiro, massacrada pelo Exército |
| Contestado (1912–16) | PR/SC | camponeses expulsos por ferrovia e madeireira |
| Vacina (1904) | Rio | vacinação obrigatória autoritária e reforma urbana que expulsou pobres |
| Chibata (1910) | Rio | marinheiros contra castigos físicos (João Cândido) |
| Greve geral (1917) | São Paulo | operários por melhores condições |
| Tenentismo (anos 1920) | vários | jovens oficiais contra as oligarquias (Coluna Prestes) |

1922 também teve a Semana de Arte Moderna e a fundação do Partido Comunista. A crise de 1929 e a disputa sucessória levaram à **Revolução de 1930**.

:::enem
Canudos aparece com trechos de “Os Sertões”, de Euclides da Cunha. A Revolta da Vacina é cobrada como conflito entre modernização autoritária e população pobre.
:::
` }
    ],
    exercicios: [
      escolha('O “voto de cabresto” está associado a:', ['voto secreto', 'coronelismo', 'voto feminino', 'tenentismo'], 1, 'O coronel controlava o voto dos dependentes: **coronelismo**.'),
      escolha('A Revolta da Chibata (1910) foi liderada por:', ['tenentes do Exército', 'marinheiros contra castigos físicos', 'camponeses do Contestado', 'operários anarquistas'], 1, 'Liderada por **João Cândido**, marinheiros exigiram o fim das chibatadas.')
    ],
    resumo: ['Voto aberto; exclusão de analfabetos e mulheres.', 'Coronelismo, política dos governadores, café com leite.', 'Canudos, Contestado, Vacina, Chibata, greves, tenentismo.', 'Fim em 1930.'],
    flashcards: [['Líder de Canudos', 'Antônio Conselheiro.'], ['Convênio de Taubaté', 'Política de valorização do café (1906).'], ['Coluna Prestes', 'Marcha tenentista pelo interior do Brasil (1925–1927).']],
    referencias: refsBr
  }),
  aula('hi-imperialismo', {
    titulo: 'Imperialismo e Primeira Guerra Mundial',
    duracaoMin: 40,
    prerequisitos: ['hi-industrial'],
    resumoCurto: 'Partilha da África e da Ásia, justificativas racistas, rivalidades e a guerra de 1914–1918.',
    secoes: [
      { titulo: 'O neocolonialismo', texto: `
No século XIX, a **Segunda Revolução Industrial** exigia matérias-primas, mercados e áreas de investimento. As potências europeias (e depois EUA e Japão) dominaram a África e a Ásia.

Na **Conferência de Berlim** (1884–1885), europeus dividiram a África **sem nenhum africano presente**, traçando fronteiras que ignoravam povos e culturas — origem de muitos conflitos atuais.

Justificativas: **darwinismo social** e a ideia de “missão civilizadora” (“o fardo do homem branco”), hoje reconhecidas como **racismo** a serviço da exploração.

:::enem
Charges da época mostrando a partilha do mundo como um bolo são clássicas. Lembre também da resistência: Etiópia (vitória em Adwa, 1896), Guerra dos Boxers na China, revoltas na Índia.
:::
` },
      { titulo: 'Primeira Guerra (1914–1918)', texto: `
Causas: rivalidades imperialistas e econômicas, nacionalismos (pan-eslavismo, revanchismo francês pela Alsácia-Lorena), corrida armamentista e sistema de alianças:

- **Tríplice Entente**: Reino Unido, França, Rússia (depois EUA);
- **Tríplice Aliança**: Alemanha, Áustria-Hungria (Itália mudou de lado).

O estopim foi o assassinato do arquiduque Francisco Ferdinando em Sarajevo. Guerra de **trincheiras**, armas químicas, metralhadoras, milhões de mortos.

O **Tratado de Versalhes** (1919) impôs à Alemanha culpa, perdas territoriais e indenizações pesadas — o ressentimento alimentaria o nazismo. A guerra também ajudou a derrubar o czarismo na Rússia (1917).
` }
    ],
    exercicios: [
      escolha('A Conferência de Berlim (1884–1885) é lembrada por:', ['libertar as colônias africanas', 'dividir a África entre potências europeias sem participação africana', 'criar a Liga das Nações', 'encerrar a Primeira Guerra'], 1, 'Potências europeias traçaram fronteiras **sem africanos** à mesa.'),
      escolha('O Tratado de Versalhes contribuiu para a Segunda Guerra porque:', ['fortaleceu a Alemanha', 'impôs pesadas punições à Alemanha, gerando ressentimento', 'criou a ONU', 'dividiu a África'], 1, 'Culpa, perdas e indenizações geraram **revanchismo** explorado pelos nazistas.')
    ],
    resumo: ['Imperialismo: matérias-primas, mercados, investimentos.', 'Conferência de Berlim e fronteiras artificiais.', 'Darwinismo social como justificativa racista.', '1ª Guerra: alianças, trincheiras, Versalhes.'],
    flashcards: [['Estopim da Primeira Guerra', 'Assassinato de Francisco Ferdinando, em Sarajevo (1914).'], ['País africano que derrotou a Itália em 1896', 'Etiópia (Batalha de Adwa).'], ['Darwinismo social', 'Uso distorcido da evolução para justificar dominação.']],
    referencias: refsGeral
  }),
  aula('hi-entreguerras', {
    titulo: 'Revolução Russa, crise de 1929 e totalitarismos',
    duracaoMin: 40,
    prerequisitos: ['hi-imperialismo'],
    resumoCurto: 'Da queda do czar ao stalinismo, o crash da Bolsa, o New Deal e a ascensão do fascismo e do nazismo.',
    secoes: [
      { titulo: 'Revolução Russa e crise de 1929', texto: `
Em **1917**, a Rússia, arrasada pela guerra e pela fome, derrubou o czar. Em outubro, os **bolcheviques** (Lenin) tomaram o poder, retiraram o país da guerra e criaram o primeiro Estado socialista. Depois vieram a guerra civil, a NEP e, com **Stalin**, a planificação, a coletivização forçada e a repressão (expurgos, gulags).

Nos EUA, a superprodução, a especulação e a queda do consumo levaram à **quebra da Bolsa de Nova York (1929)** e à **Grande Depressão**: desemprego em massa no mundo todo. A resposta foi o **New Deal** de Roosevelt, com obras públicas e intervenção estatal inspiradas em ideias de Keynes.

:::conexao
No Brasil, a crise derrubou o preço do café e enfraqueceu a oligarquia cafeeira, contribuindo para a Revolução de 1930.
:::
` },
      { titulo: 'Totalitarismos', texto: `
Na crise, cresceram regimes **totalitários** com partido único, culto ao líder, propaganda de massa, perseguição a opositores e nacionalismo extremo:

- **Fascismo italiano** (Mussolini, 1922).
- **Nazismo alemão** (Hitler, 1933): antissemitismo, racismo “científico”, expansionismo (espaço vital). Resultou no **Holocausto**, o extermínio de cerca de 6 milhões de judeus, além de ciganos, pessoas com deficiência, homossexuais e opositores.

:::enem
O Enem usa propaganda nazista e fascista para cobrar características desses regimes: manipulação das massas, criação de inimigos internos e uso da mídia. Diferencie também: o stalinismo foi totalitário, mas de ideologia comunista.
:::
` }
    ],
    exercicios: [
      escolha('O New Deal foi uma resposta à crise de 1929 baseada em:', ['liberalismo absoluto', 'intervenção do Estado na economia', 'fim do capitalismo', 'volta ao padrão-ouro'], 1, 'Obras públicas, regulação e seguridade social: **intervenção estatal**.'),
      escolha('Uma característica comum ao fascismo e ao nazismo é:', ['pluripartidarismo', 'culto ao líder e partido único', 'defesa do internacionalismo operário', 'liberdade de imprensa'], 1, 'Ambos tinham **partido único**, culto ao líder e propaganda massiva.')
    ],
    resumo: ['1917: bolcheviques no poder; Stalin e repressão.', '1929: crash e Grande Depressão; New Deal.', 'Fascismo e nazismo: totalitarismo, propaganda, perseguição.', 'Holocausto: genocídio planejado.'],
    flashcards: [['Líder bolchevique de 1917', 'Lenin.'], ['O que foi o New Deal?', 'Plano de Roosevelt com intervenção estatal contra a Depressão.'], ['Holocausto', 'Genocídio de cerca de 6 milhões de judeus pelo regime nazista.']],
    referencias: refsGeral
  }),
  aula('hi-segunda-guerra', {
    titulo: 'Segunda Guerra Mundial',
    duracaoMin: 35,
    prerequisitos: ['hi-entreguerras'],
    resumoCurto: 'Causas, Eixo × Aliados, Holocausto, participação brasileira, bombas atômicas e a criação da ONU.',
    secoes: [
      { titulo: 'Causas e desenvolvimento', texto: `
Causas: Tratado de Versalhes e revanchismo, crise de 1929, expansionismo nazifascista e japonês, e a **política de apaziguamento** das democracias (Acordo de Munique, 1938).

A guerra começou com a invasão da Polônia pela Alemanha (1939). Blocos:
- **Eixo**: Alemanha, Itália, Japão;
- **Aliados**: Reino Unido, França, depois URSS (1941, após ser invadida) e EUA (1941, após Pearl Harbor).

Viradas: Batalha de **Stalingrado** (1942–43), desembarque na Normandia (Dia D, 1944). A Alemanha se rendeu em maio de 1945; o Japão, após as bombas atômicas em **Hiroshima e Nagasaki** (agosto de 1945).
` },
      { titulo: 'O Brasil e o pós-guerra', texto: `
O Brasil de Vargas negociou com os dois lados e entrou na guerra ao lado dos Aliados em 1942 (após ataques a navios brasileiros). A **FEB** lutou na Itália (Monte Castelo). Em troca, os EUA financiaram a usina siderúrgica de **Volta Redonda** (CSN).

:::atencao Contradição
O Brasil lutava contra ditaduras na Europa enquanto vivia a ditadura do Estado Novo — contradição que ajudou a derrubar Vargas em 1945.
:::

Consequências: dezenas de milhões de mortos, criação da **ONU** (1945), Declaração Universal dos Direitos Humanos (1948), julgamentos de Nuremberg e o início da Guerra Fria entre EUA e URSS.
` }
    ],
    exercicios: [
      escolha('A entrada dos EUA na Segunda Guerra ocorreu após:', ['a invasão da Polônia', 'o ataque japonês a Pearl Harbor', 'a Batalha de Stalingrado', 'o Dia D'], 1, 'O ataque a **Pearl Harbor** (dezembro de 1941) levou os EUA à guerra.'),
      escolha('Uma contrapartida obtida pelo Brasil ao se aliar aos EUA foi:', ['a construção da usina de Volta Redonda', 'a anexação da Guiana', 'o fim da dívida externa', 'um assento permanente na ONU'], 0, 'O financiamento da **CSN (Volta Redonda)** foi parte do acordo.')
    ],
    resumo: ['Causas: Versalhes, crise de 1929, expansionismo, apaziguamento.', 'Eixo × Aliados; Stalingrado e Dia D.', 'FEB na Itália; Volta Redonda.', 'ONU (1945) e Declaração Universal (1948).'],
    flashcards: [['Batalha considerada virada no front oriental', 'Stalingrado.'], ['Força brasileira que lutou na Itália', 'FEB (Força Expedicionária Brasileira).'], ['Ano da Declaração Universal dos Direitos Humanos', '1948.']],
    referencias: refsGeral
  }),
  aula('hi-guerra-fria', {
    titulo: 'Guerra Fria e descolonização',
    duracaoMin: 40,
    prerequisitos: ['hi-segunda-guerra'],
    resumoCurto: 'Mundo bipolar, corrida armamentista e espacial, conflitos indiretos, independências na África e na Ásia e o fim da URSS.',
    secoes: [
      { titulo: 'Um mundo bipolar', texto: `
EUA (capitalismo) × URSS (socialismo) disputaram influência sem guerra direta entre si — mas com muitas guerras “quentes” em outros lugares.

- **Plano Marshall** (ajuda dos EUA à Europa) e **OTAN** × **Pacto de Varsóvia**.
- **Muro de Berlim** (1961–1989), símbolo da divisão.
- Conflitos: Guerra da Coreia, **Guerra do Vietnã**, Revolução Cubana (1959) e **Crise dos Mísseis** (1962), quando o mundo esteve perto de uma guerra nuclear.
- Corrida espacial: Sputnik (1957), Gagárin (1961), chegada à Lua (1969).

:::conexao
Na América Latina, o medo do comunismo levou os EUA a apoiar golpes e ditaduras — inclusive o de 1964 no Brasil.
:::
` },
      { titulo: 'Descolonização e fim da Guerra Fria', texto: `
Após 1945, colônias na Ásia e na África conquistaram a independência: Índia (1947, com a resistência não violenta de **Gandhi**), Argélia (guerra contra a França), Angola e Moçambique (1975, contra Portugal). A **Conferência de Bandung** (1955) reuniu países afro-asiáticos e originou o **Movimento dos Não Alinhados**.

Muitas independências deixaram fronteiras artificiais, dependência econômica e conflitos internos — e o **apartheid** na África do Sul durou até 1994 (Nelson Mandela).

O fim: reformas de **Gorbachev** (glasnost e perestroika), queda do Muro (1989), reunificação alemã e **dissolução da URSS (1991)**.
` }
    ],
    exercicios: [
      escolha('A Crise dos Mísseis de 1962 envolveu:', ['Coreia e Japão', 'EUA, URSS e Cuba', 'Alemanha e França', 'Índia e Paquistão'], 1, 'Mísseis soviéticos em **Cuba** levaram EUA e URSS à beira de um conflito nuclear.'),
      escolha('O Movimento dos Não Alinhados reunia países que:', ['apoiavam a OTAN', 'buscavam não se submeter a nenhum dos dois blocos', 'eram colônias europeias', 'integravam o Pacto de Varsóvia'], 1, 'Países recém-independentes buscavam **autonomia** frente a EUA e URSS.')
    ],
    resumo: ['EUA × URSS sem guerra direta.', 'OTAN × Varsóvia; Muro de Berlim.', 'Coreia, Vietnã, Cuba e Crise dos Mísseis.', 'Descolonização; fim da URSS em 1991.'],
    flashcards: [['Ano da queda do Muro de Berlim', '1989.'], ['Glasnost e perestroika', 'Abertura política e reestruturação econômica de Gorbachev.'], ['Fim do apartheid', '1994, com a eleição de Nelson Mandela.']],
    referencias: refsGeral
  }),
  aula('hi-republica-populista', {
    titulo: 'República de 1946 a 1964',
    duracaoMin: 35,
    prerequisitos: ['hi-vargas'],
    resumoCurto: 'Constituição de 1946, Dutra, segundo governo Vargas, JK e os 50 anos em 5, Jânio, Jango e as reformas de base.',
    secoes: [
      { titulo: 'De Dutra a JK', texto: `
A **Constituição de 1946** restabeleceu a democracia (mas analfabetos ainda não votavam).

- **Dutra** (1946–51): alinhamento aos EUA, PCB colocado na ilegalidade.
- **Vargas** (1951–54): nacionalismo econômico, criação da **Petrobras** (1953, campanha “O petróleo é nosso”); crise política terminou com seu suicídio (1954).
- **Juscelino Kubitschek** (1956–61): **Plano de Metas** (“50 anos em 5”), indústria automobilística, rodovias, construção de **Brasília** (1960). Crescimento com capital estrangeiro, mas com inflação e dívida externa.

:::conexao
O “rodoviarismo” de JK ajuda a explicar por que o Brasil depende tanto do transporte por caminhões até hoje.
:::
` },
      { titulo: 'Jânio, Jango e o golpe', texto: `
**Jânio Quadros** renunciou em 1961, após 7 meses. A posse do vice **João Goulart (Jango)** foi contestada por militares; a solução foi o **parlamentarismo** provisório, derrubado por plebiscito em 1963.

Jango propôs as **reformas de base**: agrária, urbana, educacional, eleitoral (voto dos analfabetos). Setores conservadores, empresários, parte da classe média, da Igreja e os EUA (no contexto da Guerra Fria) se opuseram. Em **31 de março/1º de abril de 1964**, um golpe civil-militar o depôs.
` }
    ],
    exercicios: [
      escolha('O Plano de Metas de JK ficou conhecido pelo lema:', ['O petróleo é nosso', '50 anos em 5', 'Ordem e progresso', 'Brasil, ame-o ou deixe-o'], 1, 'JK prometeu **50 anos de progresso em 5** de governo.'),
      escolha('As reformas de base de João Goulart incluíam:', ['privatização da Petrobras', 'reforma agrária e voto dos analfabetos', 'fim do salário mínimo', 'volta da monarquia'], 1, 'Reforma **agrária**, urbana, educacional e extensão do voto aos analfabetos.')
    ],
    resumo: ['Constituição de 1946: democracia com limites.', 'Vargas: Petrobras (1953).', 'JK: Plano de Metas, Brasília, indústria automobilística.', 'Jango: reformas de base; golpe de 1964.'],
    flashcards: [['Ano da criação da Petrobras', '1953.'], ['Inauguração de Brasília', '1960.'], ['O que foi a “solução parlamentarista” de 1961?', 'Posse de Jango com poderes reduzidos por um regime parlamentarista.']],
    referencias: refsBr
  }),
  aula('hi-redemocratizacao', {
    titulo: 'Redemocratização e Constituição de 1988',
    duracaoMin: 35,
    prerequisitos: ['hi-ditadura'],
    resumoCurto: 'Abertura lenta e gradual, Anistia, Diretas Já, Constituição Cidadã e os direitos que ela garantiu.',
    secoes: [
      { titulo: 'A abertura', texto: `
A partir de Geisel (1974), a ditadura promoveu uma abertura “**lenta, gradual e segura**”, sob pressão da crise econômica, das greves do ABC (lideradas por metalúrgicos), da Igreja, da OAB, de estudantes e de artistas.

- **Lei da Anistia (1979)**: permitiu a volta de exilados, mas também perdoou agentes do Estado que torturaram — tema ainda debatido.
- Volta do pluripartidarismo (1979).
- **Diretas Já** (1983–84): enormes comícios pela eleição direta para presidente. A emenda Dante de Oliveira foi derrotada no Congresso.
- Tancredo Neves foi eleito indiretamente (1985), mas morreu antes da posse; assumiu José Sarney.
` },
      { titulo: 'A Constituição Cidadã', texto: `
Promulgada em **5 de outubro de 1988**, ampliou direitos:

- voto facultativo para analfabetos e jovens de 16 e 17 anos;
- **racismo como crime inafiançável e imprescritível**;
- direitos indígenas (art. 231) e quilombolas;
- criação do **SUS** (saúde como direito de todos e dever do Estado);
- direitos trabalhistas ampliados, função social da propriedade;
- Ministério Público fortalecido, habeas data, mandado de injunção.

:::enem
Questões cobram a relação entre movimentos sociais e direitos conquistados na Constituinte, e a distância entre o direito escrito e a realidade.
:::
` }
    ],
    exercicios: [
      escolha('O movimento Diretas Já reivindicava:', ['o fim da república', 'eleições diretas para presidente', 'a volta do parlamentarismo', 'o voto censitário'], 1, 'Milhões nas ruas por **eleição direta para presidente**.'),
      escolha('A Constituição de 1988 tornou o racismo:', ['contravenção leve', 'crime inafiançável e imprescritível', 'tema apenas educacional', 'crime prescritível em 5 anos'], 1, 'Art. 5º, XLII: crime **inafiançável e imprescritível**.')
    ],
    resumo: ['Abertura lenta, gradual e segura.', 'Anistia (1979), greves do ABC, Diretas Já.', 'Constituição de 1988: Constituição Cidadã.', 'SUS, direitos indígenas, racismo como crime.'],
    flashcards: [['Data da promulgação da Constituição de 1988', '5 de outubro de 1988.'], ['Emenda derrotada das Diretas Já', 'Dante de Oliveira.'], ['Primeiro presidente civil após a ditadura (a assumir)', 'José Sarney.']],
    referencias: [REF.matrizCH, REF.constituicao, REF.schwarcz]
  }),
  aula('hi-movimentos-sociais', {
    titulo: 'Movimentos sociais e cidadania no Brasil',
    duracaoMin: 30,
    prerequisitos: ['hi-redemocratizacao'],
    resumoCurto: 'Movimento negro, feminista, indígena, operário, sem-terra e LGBTQIA+: lutas e conquistas no Brasil contemporâneo.',
    secoes: [
      { titulo: 'Lutas e conquistas', texto: `
| Movimento | Marcos |
|---|---|
| Operário | greves de 1917 e do ABC (1978–80), CLT (1943) |
| Feminista | voto feminino (1932), Lei Maria da Penha (2006), Lei do Feminicídio (2015) |
| Negro | Frente Negra Brasileira (1931), MNU (1978), Lei 7.716/89, cotas (Lei 12.711/2012) |
| Indígena | articulação na Constituinte, art. 231 |
| Sem-terra | MST (1984), luta pela reforma agrária |
| LGBTQIA+ | união estável reconhecida pelo STF (2011), criminalização da homofobia (STF, 2019) |
` },
      { titulo: 'Cidadania como conquista', texto: `
Cidadania não é dada: ela é **ampliada** por lutas. Direitos civis, políticos e sociais chegaram ao Brasil em ordem e ritmo diferentes dos países europeus — muitas vezes “de cima para baixo”, como os direitos trabalhistas sob Vargas.

:::enem
Questões trazem cartazes, letras de música ou manifestos e pedem a reivindicação do movimento ou a relação com uma lei. Leia a fonte com atenção: quem fala, quando e contra o quê.
:::
` }
    ],
    exercicios: [
      escolha('A Lei Maria da Penha (2006) trata de:', ['cotas raciais', 'violência doméstica e familiar contra a mulher', 'reforma agrária', 'direitos trabalhistas'], 1, 'Cria mecanismos para coibir a **violência doméstica contra a mulher**.'),
      escolha('O MST tem como principal bandeira:', ['a privatização de terras públicas', 'a reforma agrária', 'o voto facultativo', 'o fim do SUS'], 1, 'O Movimento dos Trabalhadores Rurais Sem Terra luta pela **reforma agrária**.')
    ],
    resumo: ['Cidadania é ampliada por lutas sociais.', 'Feminismo: voto (1932), Maria da Penha (2006).', 'Movimento negro: MNU, Lei 7.716, cotas.', 'MST, indígenas e LGBTQIA+.'],
    flashcards: [['Ano do voto feminino no Brasil', '1932.'], ['Lei de cotas nas universidades federais', 'Lei 12.711/2012.'], ['Movimento Negro Unificado (MNU)', 'Fundado em 1978.']],
    referencias: [REF.matrizCH, REF.schwarcz, REF.constituicao]
  })
];
