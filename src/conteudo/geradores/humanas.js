// Modelos paramétricos de Humanas: só onde existe cálculo de verdade (fusos, escalas, demografia, cronologia). RNCWEB
import { montarAlternativas, montarTextuais, num, pct, CIDADES } from './base.js';

const ge = (id, topico, habilidade, dificuldade, aula, gerar) => ({ id: `g-ge-${id}`, area: 'humanas', disciplina: 'geografia', topico, habilidade, dificuldade, aula, gerar });
const hi = (id, topico, habilidade, dificuldade, aula, gerar) => ({ id: `g-hi-${id}`, area: 'humanas', disciplina: 'historia', topico, habilidade, dificuldade, aula, gerar });

const LUGARES = [
  ['Brasília', -3], ['Manaus', -4], ['Rio Branco', -5], ['Fernando de Noronha', -2], ['Lisboa', 0], ['Londres', 0], ['Paris', 1],
  ['Joanesburgo', 2], ['Moscou', 3], ['Dubai', 4], ['Nova Délhi', 5.5], ['Pequim', 8], ['Tóquio', 9], ['Sydney', 10], ['Nova York', -5], ['Cidade do México', -6], ['Los Angeles', -8], ['Buenos Aires', -3]
];
const hora = (h) => {
  const t = ((h % 24) + 24) % 24;
  return `${String(Math.floor(t)).padStart(2, '0')}h${String(Math.round((t % 1) * 60)).padStart(2, '0')}`;
};
const ROMANOS = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
const romano = (n) => ROMANOS.reduce((s, [v, l]) => { while (n >= v) { s += l; n -= v; } return s; }, '');

const geografia = [
  ge('fusos', 'ge-cartografia', 'CH-H6', 2, 'ge-cartografia', (r) => {
    const a = r.escolha(LUGARES);
    let b = r.escolha(LUGARES);
    while (b[1] === a[1]) b = r.escolha(LUGARES);
    const h = r.int(0, 23);
    const certo = h + (b[1] - a[1]);
    return {
      enunciado: `Considerando os fusos horários oficiais (sem horário de verão), em ${a[0]} (UTC${a[1] >= 0 ? '+' : '−'}${num(Math.abs(a[1]), 1)}) são ${hora(h)}.\n\nQue horas são, no mesmo instante, em ${b[0]} (UTC${b[1] >= 0 ? '+' : '−'}${num(Math.abs(b[1]), 1)})?`,
      resolucao: `Diferença: (${num(b[1], 1)}) − (${num(a[1], 1)}) = ${b[1] - a[1] > 0 ? '+' : ''}${num(b[1] - a[1], 1)} h. ${b[1] > a[1] ? 'A leste, o relógio está adiantado' : 'A oeste, o relógio está atrasado'}: ${hora(h)} ${b[1] > a[1] ? '+' : '−'} ${num(Math.abs(b[1] - a[1]), 1)} h = **${hora(certo)}**${certo >= 24 ? ' (do dia seguinte)' : certo < 0 ? ' (do dia anterior)' : ''}.`,
      ...montarAlternativas(r, certo + 48, [
        { valor: h - (b[1] - a[1]) + 48, porque: 'Inverteu o sentido: a leste as horas são adiantadas, a oeste, atrasadas.' },
        { valor: h + Math.abs(b[1]) + Math.abs(a[1]) + 48, porque: 'Somou os módulos dos fusos sem considerar os sinais.' },
        { valor: h + 48, porque: 'Ignorou a diferença de fuso.' },
        { valor: h + (b[1] - a[1]) * 2 + 48, porque: 'Contou a diferença de fusos duas vezes.' },
        { valor: h + (b[1] - a[1]) + 1 + 48, porque: 'Contou um fuso a mais.' },
        { valor: h + (b[1] - a[1]) - 1 + 48, porque: 'Contou um fuso a menos.' }
      ], (x) => hora(x - 48))
    };
  }),
  ge('escala-mapa', 'ge-cartografia', 'CH-H6', 2, 'ge-cartografia', (r) => {
    const km = r.passo(50, 900, 25), cm = r.escolha([2, 2.5, 4, 5, 8, 10]);
    const esc = km * 100000 / cm;
    const a = r.escolha(CIDADES);
    return {
      enunciado: `Em linha reta, ${a} fica a ${km} km de outra cidade. Num mapa, essa distância aparece com ${num(cm, 1)} cm.\n\nA escala numérica desse mapa é`,
      resolucao: `${km} km = ${(km * 100000).toLocaleString('pt-BR')} cm. Escala = ${num(cm, 1)} : ${(km * 100000).toLocaleString('pt-BR')} → **1 : ${esc.toLocaleString('pt-BR')}**.`,
      ...montarAlternativas(r, esc, [
        { valor: esc / 1000, porque: 'Converteu km para metros, não para centímetros.' },
        { valor: esc * 10, porque: 'Errou a conversão por um fator 10.' },
        { valor: km * cm * 100000, porque: 'Multiplicou pela medida no mapa em vez de dividir.' },
        { valor: km / cm, porque: 'Dividiu sem converter as unidades.' }
      ], (x) => `1 : ${Math.round(x).toLocaleString('pt-BR')}`)
    };
  }),
  ge('densidade', 'ge-populacao', 'CH-H6', 1, null, (r) => {
    const area = r.passo(200, 9000, 100), dens = r.passo(5, 400, 5);
    const pop = area * dens;
    return {
      enunciado: `Um município tem ${pop.toLocaleString('pt-BR')} habitantes e área de ${area.toLocaleString('pt-BR')} km².\n\nSua densidade demográfica é de`,
      resolucao: `Densidade = população ÷ área = ${pop.toLocaleString('pt-BR')} ÷ ${area.toLocaleString('pt-BR')} = **${num(dens, 1)} hab/km²**. É uma média: não diz como a população se distribui dentro do município.`,
      ...montarAlternativas(r, dens, [
        { valor: area / pop, porque: 'Inverteu a divisão (área ÷ população).' },
        { valor: dens * 10, porque: 'Errou uma casa decimal na divisão.' },
        { valor: pop / area / 100, porque: 'Converteu a área para hectares sem necessidade.' },
        { valor: dens / 10, porque: 'Errou uma casa decimal na divisão.' }
      ], (x) => `${num(x, 3)} hab/km²`)
    };
  }),
  ge('crescimento-vegetativo', 'ge-populacao', 'CH-H6', 2, null, (r) => {
    const nat = r.passo(9, 30, 0.5), mort = r.passo(5, 12, 0.5);
    const certo = (nat - mort) / 10;
    return {
      enunciado: `Em um país, a taxa de natalidade é de ${num(nat, 1)} nascimentos por mil habitantes e a de mortalidade, ${num(mort, 1)} óbitos por mil habitantes, ao ano.\n\nDesconsiderando migrações, a taxa de crescimento vegetativo (natural) é de`,
      resolucao: `Crescimento vegetativo = natalidade − mortalidade = ${num(nat, 1)}‰ − ${num(mort, 1)}‰ = ${num(nat - mort, 1)}‰ = **${pct(certo, 2)} ao ano**.`,
      ...montarAlternativas(r, certo, [
        { valor: (nat + mort) / 10, porque: 'Somou as taxas.' },
        { valor: nat - mort, porque: 'Leu o valor por mil (‰) como se fosse por cem (%).' },
        { valor: nat / mort, porque: 'Dividiu as taxas.' },
        { valor: nat / 10, porque: 'Considerou só a natalidade.' },
        { valor: (nat - mort) / 100, porque: 'Dividiu por 100 um valor que já estava em ‰.' }
      ], (x) => `${pct(x, 2)} ao ano`, { negativos: true })
    };
  }),
  ge('coordenadas', 'ge-cartografia', 'CH-H6', 1, 'ge-cartografia', (r) => {
    const lat = r.int(1, 33) * (r() < 0.75 ? -1 : 1), lon = -r.int(35, 73);
    const hem = `${lat < 0 ? 'Sul' : 'Norte'} e Oeste`;
    return {
      enunciado: `Um ponto no território sul-americano tem coordenadas ${Math.abs(lat)}° ${lat < 0 ? 'S' : 'N'} e ${Math.abs(lon)}° O.\n\nEsse ponto está localizado nos hemisférios`,
      resolucao: `A latitude indica o hemisfério em relação ao Equador (${lat < 0 ? 'S → Sul' : 'N → Norte'}); a longitude, em relação ao meridiano de Greenwich (O → Oeste). Resposta: **${hem}**.`,
      ...montarTextuais(r, { texto: hem }, [
        { texto: `${lat < 0 ? 'Norte' : 'Sul'} e Oeste`, porque: 'Trocou o hemisfério da latitude.' },
        { texto: `${lat < 0 ? 'Sul' : 'Norte'} e Leste`, porque: 'Longitude “O” significa Oeste de Greenwich.' },
        { texto: `${lat < 0 ? 'Norte' : 'Sul'} e Leste`, porque: 'Trocou os dois hemisférios.' },
        { texto: 'Sul e Oriental, por estar abaixo do Trópico de Capricórnio', porque: 'Trópicos não definem hemisférios; e a longitude é Oeste (ocidental).' }
      ])
    };
  })
];

const historia = [
  hi('seculo', 'hi-moderna', 'CH-H1', 1, null, (r) => {
    const ano = r.escolha([r.int(1, 1950), r.int(1001, 1999), r.int(1, 19) * 100, r.int(1, 19) * 100 + 1]);
    const s = Math.ceil(ano / 100);
    const marco = r.escolha(['um documento', 'uma moeda', 'uma carta', 'um mapa', 'uma pintura']);
    return {
      enunciado: `Um museu exibe ${marco} datado do ano ${ano} d.C.\n\nEsse objeto pertence a qual século?`,
      resolucao: `Século = arredonde para cima ano ÷ 100. Anos terminados em 00 fecham o século (o ano ${s * 100} é o último do século ${romano(s)}). ${ano} ÷ 100 = ${num(ano / 100, 2)} → **século ${romano(s)}**.`,
      ...montarAlternativas(r, s, [
        { valor: Math.floor(ano / 100), porque: 'Usou os dois primeiros algarismos do ano, esquecendo que o século I vai do ano 1 ao 100.' },
        { valor: s + 1, porque: 'Somou 1 a mais ao arredondar.' },
        { valor: s - 1, porque: 'Errou a contagem por um século.' },
        { valor: s > 2 ? s - 2 : s + 3, porque: 'Errou a contagem dos séculos.' },
        { valor: s + 2, porque: 'Errou a contagem dos séculos.' }
      ], (x) => `Século ${romano(Math.max(1, Math.round(x)))}`)
    };
  }),
  hi('intervalo', 'hi-moderna', 'CH-H1', 1, null, (r) => {
    const fatos = [
      ['a chegada da esquadra de Cabral ao litoral da Bahia', 1500], ['a Independência do Brasil', 1822], ['a Lei Áurea', 1888], ['a Proclamação da República', 1889],
      ['a Revolução Francesa', 1789], ['o início da Revolução de 1930', 1930], ['o golpe civil-militar de 1964', 1964], ['a promulgação da Constituição de 1988', 1988],
      ['a queda do Muro de Berlim', 1989], ['o fim da Segunda Guerra Mundial', 1945], ['a Independência dos Estados Unidos', 1776], ['a vinda da família real portuguesa ao Brasil', 1808]
    ];
    const a = r.escolha(fatos);
    let b = r.escolha(fatos);
    while (b[1] === a[1]) b = r.escolha(fatos);
    const [x, y] = a[1] < b[1] ? [a, b] : [b, a];
    const certo = y[1] - x[1];
    return {
      enunciado: `Quantos anos se passaram entre ${x[0]} (${x[1]}) e ${y[0]} (${y[1]})?`,
      resolucao: `${y[1]} − ${x[1]} = **${certo} anos** — cerca de ${num(certo / 100, 1)} século(s).`,
      ...montarAlternativas(r, certo, [
        { valor: certo + 100, porque: 'Errou a subtração em uma centena.' },
        { valor: Math.ceil(y[1] / 100) - Math.ceil(x[1] / 100), porque: 'Contou a diferença de séculos, não de anos.' },
        { valor: certo - 10, porque: 'Errou a subtração em uma dezena.' },
        { valor: certo + 10, porque: 'Errou a subtração em uma dezena.' },
        { valor: certo + 1, porque: 'Contou os dois anos extremos como se fosse um intervalo inclusivo.' }
      ], (v) => `${num(v, 0)} ${v === 1 ? 'ano' : 'anos'}`)
    };
  })
];

export default [...geografia, ...historia];
