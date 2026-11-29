// Tabela periódica: Z|símbolo|nome|massa atômica (IUPAC, arredondada; entre colchetes = isótopo mais estável)|categoria|período|grupo. RNCWEB
const BRUTO = `1|H|Hidrogênio|1,008|nao-metal|1|1
2|He|Hélio|4,0026|gas-nobre|1|18
3|Li|Lítio|6,94|metal-alcalino|2|1
4|Be|Berílio|9,0122|alcalino-terroso|2|2
5|B|Boro|10,81|semimetal|2|13
6|C|Carbono|12,011|nao-metal|2|14
7|N|Nitrogênio|14,007|nao-metal|2|15
8|O|Oxigênio|15,999|nao-metal|2|16
9|F|Flúor|18,998|halogenio|2|17
10|Ne|Neônio|20,180|gas-nobre|2|18
11|Na|Sódio|22,990|metal-alcalino|3|1
12|Mg|Magnésio|24,305|alcalino-terroso|3|2
13|Al|Alumínio|26,982|metal-representativo|3|13
14|Si|Silício|28,085|semimetal|3|14
15|P|Fósforo|30,974|nao-metal|3|15
16|S|Enxofre|32,06|nao-metal|3|16
17|Cl|Cloro|35,45|halogenio|3|17
18|Ar|Argônio|39,948|gas-nobre|3|18
19|K|Potássio|39,098|metal-alcalino|4|1
20|Ca|Cálcio|40,078|alcalino-terroso|4|2
21|Sc|Escândio|44,956|metal-transicao|4|3
22|Ti|Titânio|47,867|metal-transicao|4|4
23|V|Vanádio|50,942|metal-transicao|4|5
24|Cr|Crômio|51,996|metal-transicao|4|6
25|Mn|Manganês|54,938|metal-transicao|4|7
26|Fe|Ferro|55,845|metal-transicao|4|8
27|Co|Cobalto|58,933|metal-transicao|4|9
28|Ni|Níquel|58,693|metal-transicao|4|10
29|Cu|Cobre|63,546|metal-transicao|4|11
30|Zn|Zinco|65,38|metal-transicao|4|12
31|Ga|Gálio|69,723|metal-representativo|4|13
32|Ge|Germânio|72,630|semimetal|4|14
33|As|Arsênio|74,922|semimetal|4|15
34|Se|Selênio|78,971|nao-metal|4|16
35|Br|Bromo|79,904|halogenio|4|17
36|Kr|Criptônio|83,798|gas-nobre|4|18
37|Rb|Rubídio|85,468|metal-alcalino|5|1
38|Sr|Estrôncio|87,62|alcalino-terroso|5|2
39|Y|Ítrio|88,906|metal-transicao|5|3
40|Zr|Zircônio|91,224|metal-transicao|5|4
41|Nb|Nióbio|92,906|metal-transicao|5|5
42|Mo|Molibdênio|95,95|metal-transicao|5|6
43|Tc|Tecnécio|[98]|metal-transicao|5|7
44|Ru|Rutênio|101,07|metal-transicao|5|8
45|Rh|Ródio|102,91|metal-transicao|5|9
46|Pd|Paládio|106,42|metal-transicao|5|10
47|Ag|Prata|107,87|metal-transicao|5|11
48|Cd|Cádmio|112,41|metal-transicao|5|12
49|In|Índio|114,82|metal-representativo|5|13
50|Sn|Estanho|118,71|metal-representativo|5|14
51|Sb|Antimônio|121,76|semimetal|5|15
52|Te|Telúrio|127,60|semimetal|5|16
53|I|Iodo|126,90|halogenio|5|17
54|Xe|Xenônio|131,29|gas-nobre|5|18
55|Cs|Césio|132,91|metal-alcalino|6|1
56|Ba|Bário|137,33|alcalino-terroso|6|2
57|La|Lantânio|138,91|lantanideo|6|3
58|Ce|Cério|140,12|lantanideo|6|3
59|Pr|Praseodímio|140,91|lantanideo|6|3
60|Nd|Neodímio|144,24|lantanideo|6|3
61|Pm|Promécio|[145]|lantanideo|6|3
62|Sm|Samário|150,36|lantanideo|6|3
63|Eu|Európio|151,96|lantanideo|6|3
64|Gd|Gadolínio|157,25|lantanideo|6|3
65|Tb|Térbio|158,93|lantanideo|6|3
66|Dy|Disprósio|162,50|lantanideo|6|3
67|Ho|Hólmio|164,93|lantanideo|6|3
68|Er|Érbio|167,26|lantanideo|6|3
69|Tm|Túlio|168,93|lantanideo|6|3
70|Yb|Itérbio|173,05|lantanideo|6|3
71|Lu|Lutécio|174,97|lantanideo|6|3
72|Hf|Háfnio|178,49|metal-transicao|6|4
73|Ta|Tântalo|180,95|metal-transicao|6|5
74|W|Tungstênio|183,84|metal-transicao|6|6
75|Re|Rênio|186,21|metal-transicao|6|7
76|Os|Ósmio|190,23|metal-transicao|6|8
77|Ir|Irídio|192,22|metal-transicao|6|9
78|Pt|Platina|195,08|metal-transicao|6|10
79|Au|Ouro|196,97|metal-transicao|6|11
80|Hg|Mercúrio|200,59|metal-transicao|6|12
81|Tl|Tálio|204,38|metal-representativo|6|13
82|Pb|Chumbo|207,2|metal-representativo|6|14
83|Bi|Bismuto|208,98|metal-representativo|6|15
84|Po|Polônio|[209]|metal-representativo|6|16
85|At|Astato|[210]|halogenio|6|17
86|Rn|Radônio|[222]|gas-nobre|6|18
87|Fr|Frâncio|[223]|metal-alcalino|7|1
88|Ra|Rádio|[226]|alcalino-terroso|7|2
89|Ac|Actínio|[227]|actinideo|7|3
90|Th|Tório|232,04|actinideo|7|3
91|Pa|Protactínio|231,04|actinideo|7|3
92|U|Urânio|238,03|actinideo|7|3
93|Np|Netúnio|[237]|actinideo|7|3
94|Pu|Plutônio|[244]|actinideo|7|3
95|Am|Amerício|[243]|actinideo|7|3
96|Cm|Cúrio|[247]|actinideo|7|3
97|Bk|Berquélio|[247]|actinideo|7|3
98|Cf|Califórnio|[251]|actinideo|7|3
99|Es|Einstênio|[252]|actinideo|7|3
100|Fm|Férmio|[257]|actinideo|7|3
101|Md|Mendelévio|[258]|actinideo|7|3
102|No|Nobélio|[259]|actinideo|7|3
103|Lr|Laurêncio|[266]|actinideo|7|3
104|Rf|Rutherfórdio|[267]|metal-transicao|7|4
105|Db|Dúbnio|[268]|metal-transicao|7|5
106|Sg|Seabórgio|[269]|metal-transicao|7|6
107|Bh|Bóhrio|[270]|metal-transicao|7|7
108|Hs|Hássio|[277]|metal-transicao|7|8
109|Mt|Meitnério|[278]|desconhecido|7|9
110|Ds|Darmstádtio|[281]|desconhecido|7|10
111|Rg|Roentgênio|[282]|desconhecido|7|11
112|Cn|Copernício|[285]|desconhecido|7|12
113|Nh|Nihônio|[286]|desconhecido|7|13
114|Fl|Fleróvio|[289]|desconhecido|7|14
115|Mc|Moscóvio|[290]|desconhecido|7|15
116|Lv|Livermório|[293]|desconhecido|7|16
117|Ts|Tenesso|[294]|desconhecido|7|17
118|Og|Oganessônio|[294]|desconhecido|7|18`;

export const ELEMENTOS = BRUTO.split('\n').map((l) => {
  const [z, simbolo, nome, massa, categoria, periodo, grupo] = l.split('|');
  return { z: Number(z), simbolo, nome, massa, categoria, periodo: Number(periodo), grupo: Number(grupo) };
});

export const CATEGORIAS = {
  'metal-alcalino': 'Metais alcalinos', 'alcalino-terroso': 'Metais alcalinoterrosos', 'metal-transicao': 'Metais de transição',
  lantanideo: 'Lantanídeos', actinideo: 'Actinídeos', 'metal-representativo': 'Outros metais', semimetal: 'Semimetais',
  'nao-metal': 'Ametais', halogenio: 'Halogênios', 'gas-nobre': 'Gases nobres', desconhecido: 'Propriedades ainda não confirmadas'
};

const ORDEM = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s', '5f', '6d', '7p'];
const CAPACIDADE = { s: 2, p: 6, d: 10, f: 14 };

// exceções reais mais conhecidas ao diagrama de Linus Pauling
export const EXCECOES = {
  24: '[Ar] 3d⁵ 4s¹', 29: '[Ar] 3d¹⁰ 4s¹', 42: '[Kr] 4d⁵ 5s¹', 46: '[Kr] 4d¹⁰', 47: '[Kr] 4d¹⁰ 5s¹', 78: '[Xe] 4f¹⁴ 5d⁹ 6s¹', 79: '[Xe] 4f¹⁴ 5d¹⁰ 6s¹'
};

const SOBRESCRITO = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const sobrescrito = (n) => String(n).split('').map((d) => SOBRESCRITO[d]).join('');

export function distribuicaoPauling(z) {
  let resto = z;
  const subniveis = [];
  for (const s of ORDEM) {
    if (!resto) break;
    const n = Math.min(resto, CAPACIDADE[s[1]]);
    subniveis.push([s, n]);
    resto -= n;
  }
  const camadas = {};
  for (const [s, n] of subniveis) camadas[s[0]] = (camadas[s[0]] ?? 0) + n;
  return {
    texto: subniveis.map(([s, n]) => `${s}${sobrescrito(n)}`).join(' '),
    camadas: Object.entries(camadas).sort(([a], [b]) => a - b).map(([k, n]) => [`KLMNOPQ`[k - 1], n]),
    maisEnergetico: subniveis.at(-1)?.join('') ?? ''
  };
}
