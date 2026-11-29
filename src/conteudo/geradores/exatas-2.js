// Segunda leva de modelos: assuntos de cálculo que só tinham questões de fixação. RNCWEB
import { montarAlternativas, montarTextuais, num, real, pct, NOMES } from './base.js';

const mk = (prefixo, area, disciplina) => (id, topico, habilidade, dificuldade, gerar) => ({ id: `g-${prefixo}-${id}`, area, disciplina, topico, habilidade, dificuldade, aula: topico, gerar });
const mt = mk('mt', 'matematica', 'matematica');
const fi = mk('fi', 'natureza', 'fisica');
const qu = mk('qu', 'natureza', 'quimica');
const bi = mk('bi', 'natureza', 'biologia');
const mdc = (a, b) => (b ? mdc(b, a % b) : a);
const sci = (v) => { const k = Math.floor(Math.log10(Math.abs(v))); return `${num(v / 10 ** k, 2)} × 10^{${k}}`; };

export default [
  mt('troco', 'mt-operacoes', 'MT-H3', 1, (r) => {
    const itens = [[r.escolha(['cadernos', 'canetas', 'pacotes de biscoito', 'garrafas de água']), r.passo(1.5, 12, 0.5), r.int(2, 6)], [r.escolha(['lápis', 'borrachas', 'sucos', 'pães']), r.passo(0.5, 6, 0.5), r.int(2, 8)]];
    const total = itens.reduce((s, [, p, q]) => s + p * q, 0);
    const nota = [20, 50, 100].find((n) => n > total) ?? 200;
    const certo = nota - total;
    return {
      enunciado: `${r.escolha(NOMES)} comprou ${itens.map(([n, p, q]) => `${q} ${n} a ${real(p)} cada`).join(' e ')}, pagando com uma nota de ${real(nota)}.\n\nQual foi o troco?`,
      resolucao: `Total: ${itens.map(([, p, q]) => `${q} × ${num(p)}`).join(' + ')} = ${real(total)}. Troco: ${real(nota)} − ${real(total)} = **${real(certo)}**.`,
      ...montarAlternativas(r, certo, [
        { valor: nota - itens[0][1] - itens[1][1], porque: 'Descontou um item de cada, esquecendo as quantidades.' },
        { valor: total, porque: 'Esse é o valor da compra, não o troco.' },
        { valor: nota - itens[0][1] * itens[0][2], porque: 'Considerou só o primeiro item.' },
        { valor: nota - itens[1][1] * itens[1][2], porque: 'Considerou só o segundo item.' },
        { valor: certo + itens[0][1], porque: 'Contou uma unidade a menos do primeiro item.' },
        { valor: certo - itens[1][1], porque: 'Contou uma unidade a mais do segundo item.' }
      ], real)
    };
  }),
  mt('expressao', 'mt-operacoes', 'MT-H3', 1, (r) => {
    const a = r.int(2, 30), b = r.int(2, 9), c = r.int(2, 9), d = r.int(1, 5);
    const certo = a + b * (c + d) ** 2 / (c + d);
    return {
      enunciado: `Uma planilha calcula automaticamente a expressão ${a} + ${b} × (${c} + ${d})² ÷ (${c} + ${d}).\n\nQue valor ela mostra?`,
      resolucao: `Parênteses: ${c} + ${d} = ${c + d}. Potência: ${(c + d) ** 2}. Multiplicação e divisão, da esquerda para a direita: ${b} × ${(c + d) ** 2} = ${b * (c + d) ** 2}; ÷ ${c + d} = ${b * (c + d)}. Soma: ${a} + ${b * (c + d)} = **${num(certo)}**.`,
      ...montarAlternativas(r, certo, [
        { valor: ((a + b) * (c + d) ** 2) / (c + d), porque: 'Somou antes de multiplicar.' },
        { valor: a + b * (c + d ** 2) / (c + d), porque: 'Elevou só o segundo termo ao quadrado.' },
        { valor: a + (b * (c + d) ** 2) / c + d, porque: 'Tirou o segundo parêntese da divisão.' },
        { valor: a + b * (c + d) ** 2, porque: 'Esqueceu a divisão final.' }
      ], (v) => num(v))
    };
  }),
  mt('notacao-cientifica', 'mt-potencias', 'MT-H1', 2, (r) => {
    const [obj, n1, e1, uni] = r.escolha([['células em um tecido', 2, 6, 'células por mm³'], ['bactérias em uma amostra', 3, 5, 'bactérias por mL'], ['estrelas numa galáxia', 4, 10, 'estrelas por região']]);
    const mult = r.escolha([2, 3, 4, 5]) * 10 ** r.int(2, 4);
    const certo = n1 * 10 ** e1 * mult;
    return {
      enunciado: `Estima-se ${n1} × 10^{${e1}} ${uni} (${obj}). Quantas haverá em ${num(mult, 0)} unidades de volume ou região iguais?`,
      resolucao: `${n1} × 10^{${e1}} × ${num(mult, 0)} = ${n1} × 10^{${e1}} × ${sci(mult)} = **${sci(certo)}**.`,
      ...montarAlternativas(r, certo, [
        { valor: certo / 10, porque: 'Errou a soma dos expoentes por uma unidade.' },
        { valor: certo * 10, porque: 'Errou a soma dos expoentes por uma unidade.' },
        { valor: n1 * mult, porque: 'Esqueceu a potência de 10 do valor inicial.' },
        { valor: n1 * 10 ** (e1 * Math.log10(mult)), porque: 'Multiplicou os expoentes em vez de somar.' }
      ], sci)
    };
  }),
  mt('mmc', 'mt-mmc-mdc', 'MT-H2', 2, (r) => {
    const [x, y] = r.escolha([[4, 6], [6, 8], [8, 12], [10, 15], [12, 18], [6, 10], [9, 12], [15, 20], [12, 16], [20, 30]]);
    const m = (x * y) / mdc(x, y);
    const ctx = r.escolha([['Dois ônibus', 'saem do terminal', 'minutos'], ['Dois remédios', 'são tomados', 'horas'], ['Dois faróis', 'piscam', 'segundos']]);
    return {
      enunciado: `${ctx[0]} ${ctx[1]} juntos agora. Um repete o ciclo a cada ${x} ${ctx[2]}; o outro, a cada ${y} ${ctx[2]}.\n\nDepois de quanto tempo voltarão a coincidir pela primeira vez?`,
      resolucao: `“Voltar a coincidir” pede MMC. MMC(${x}, ${y}) = (${x} × ${y}) ÷ MDC(${x}, ${y}) = ${x * y} ÷ ${mdc(x, y)} = **${m} ${ctx[2]}**.`,
      ...montarAlternativas(r, m, [
        { valor: x * y, porque: 'Multiplicou os intervalos; isso é um múltiplo comum, mas não o menor.' },
        { valor: mdc(x, y), porque: 'Calculou o MDC, que serve para dividir em partes iguais.' },
        { valor: x + y, porque: 'Somou os intervalos.' },
        { valor: Math.max(x, y), porque: 'Supôs que coincidem no ciclo do mais longo.' }
      ], (v) => `${num(v, 0)} ${ctx[2]}`)
    };
  }),
  mt('mdc', 'mt-mmc-mdc', 'MT-H2', 2, (r) => {
    const g = r.escolha([4, 5, 6, 8, 10, 12, 15]), a = g * r.int(2, 9);
    let b = g * r.int(2, 9); if (b === a) b += g;
    const ctx = r.escolha([['fitas de', 'cm', 'pedaços de mesmo comprimento'], ['tábuas de', 'cm', 'peças iguais'], ['grupos de', 'alunos', 'equipes do mesmo tamanho']]);
    const certo = mdc(a, b);
    return {
      enunciado: `Deseja-se dividir ${ctx[0]} ${a} ${ctx[1]} e ${b} ${ctx[1]} em ${ctx[2]}, do maior tamanho possível e sem sobras.\n\nQual deve ser esse tamanho?`,
      resolucao: `“Maior tamanho sem sobras” pede MDC. MDC(${a}, ${b}) = **${certo} ${ctx[1]}** (${a / certo} + ${b / certo} partes).`,
      ...montarAlternativas(r, certo, [
        { valor: (a * b) / certo, porque: 'Calculou o MMC.' },
        { valor: Math.min(a, b), porque: 'Usou o menor valor, que não divide o maior sem sobra.' },
        { valor: a / certo + b / certo, porque: 'Esse é o número de partes, não o tamanho de cada uma.' },
        { valor: certo / 2, porque: 'Encontrou um divisor comum, mas não o maior.' }
      ], (v) => `${num(v, 1)} ${ctx[1]}`)
    };
  }),
  mt('venn', 'mt-conjuntos', 'MT-H2', 2, (r) => {
    const ab = r.int(3, 20), a = ab + r.int(5, 40), b = ab + r.int(5, 40), fora = r.int(0, 15), total = a + b - ab + fora;
    const [x, y] = r.escolha([['usam ônibus', 'usam bicicleta'], ['leem jornal', 'ouvem podcast'], ['praticam futebol', 'praticam vôlei']]);
    return {
      enunciado: `Numa pesquisa com ${total} estudantes, ${a} ${x}, ${b} ${y} e ${fora} não fazem nenhuma das duas coisas.\n\nQuantos fazem as duas coisas?`,
      resolucao: `Fazem pelo menos uma: ${total} − ${fora} = ${total - fora}. Inclusão-exclusão: ${a} + ${b} − x = ${total - fora} → **x = ${ab}**.`,
      ...montarAlternativas(r, ab, [
        { valor: a + b - total, porque: 'Esqueceu de descontar quem não faz nenhuma das duas.' },
        { valor: total - fora - a, porque: 'Calculou quem faz só a segunda atividade.' },
        { valor: a + b - ab, porque: 'Calculou quem faz pelo menos uma.' },
        { valor: Math.abs(a - b), porque: 'Subtraiu os dois grupos.' }
      ], (v) => num(v, 0))
    };
  }),
  mt('equacao-problema', 'mt-equacoes', 'MT-H19', 2, (r) => {
    const x = r.int(5, 40), k = r.int(2, 4), s = r.int(3, 20);
    const vezes = { 2: 'o dobro', 3: 'o triplo', 4: 'o quádruplo' }[k];
    const ctx = r.escolha([[`A idade da mãe é ${s} anos a mais que ${vezes} da idade do filho`, 'a idade do filho, em anos'], [`Um celular custa ${s} reais a mais que ${vezes} do preço de um fone`, 'o preço do fone, em reais']]);
    const total = x + (k * x + s);
    return {
      enunciado: `${ctx[0]}. Juntos, os dois valores somam ${total}.\n\nQual é ${ctx[1]}?`,
      resolucao: `x + (${k}x + ${s}) = ${total} → ${k + 1}x = ${total - s} → **x = ${x}**.`,
      ...montarAlternativas(r, x, [
        { valor: (total - s) / k, porque: `Dividiu por ${k} em vez de ${k + 1}, esquecendo o próprio x.` },
        { valor: total / (k + 1), porque: `Esqueceu de subtrair ${s} antes de dividir.` },
        { valor: k * x + s, porque: 'Calculou o outro valor.' },
        { valor: (total + s) / (k + 1), porque: `Somou ${s} em vez de subtrair.` }
      ], (v) => num(v, 2))
    };
  }),
  mt('sistema', 'mt-sistemas', 'MT-H19', 2, (r) => {
    const p1 = r.passo(20, 60, 5), p2 = r.passo(5, p1 - 5, 5), q1 = r.int(20, 200), q2 = r.int(20, 200);
    const [n1, n2] = r.escolha([['inteiras', 'meias'], ['adultos', 'crianças'], ['camisetas', 'bonés']]);
    return {
      enunciado: `Foram vendidos ${q1 + q2} itens entre ${n1}, a ${real(p1)}, e ${n2}, a ${real(p2)}, arrecadando ${real(p1 * q1 + p2 * q2)}.\n\nQuantas unidades de ${n2} foram vendidas?`,
      resolucao: `x + y = ${q1 + q2} e ${p1}x + ${p2}y = ${p1 * q1 + p2 * q2}. Substituindo x = ${q1 + q2} − y: ${p1 * (q1 + q2)} − ${p1 - p2}y = ${p1 * q1 + p2 * q2} → y = **${q2}**.`,
      ...montarAlternativas(r, q2, [
        { valor: q1, porque: `Calculou a quantidade de ${n1}.` },
        { valor: (p1 * q1 + p2 * q2) / p1, porque: 'Dividiu a arrecadação pelo preço maior, como se só houvesse um tipo.' },
        { valor: (p1 * q1 + p2 * q2) / (p1 + p2), porque: 'Dividiu a arrecadação pela soma dos preços.' },
        { valor: (q1 + q2) / 2, porque: 'Supôs metade de cada tipo.' }
      ], (v) => num(v, 1))
    };
  }),
  mt('dobras', 'mt-exponencial-log', 'MT-H21', 3, (r) => {
    const n0 = r.escolha([100, 200, 500, 1000]), k = r.int(3, 9), t = r.escolha([2, 3, 4, 5, 6]);
    const alvo = n0 * 2 ** k;
    const ctx = r.escolha(['uma cultura de bactérias', 'o número de seguidores de um perfil', 'o número de casos de uma doença sem controle']);
    return {
      enunciado: `${ctx[0].toUpperCase() + ctx.slice(1)} dobra a cada ${t} horas e começa com ${num(n0, 0)}. Em quantas horas chegará a ${num(alvo, 0)}?`,
      resolucao: `${num(n0, 0)} × 2^{n} = ${num(alvo, 0)} → 2^{n} = ${2 ** k} → n = log₂ ${2 ** k} = ${k} dobras. Tempo: ${k} × ${t} = **${k * t} h**.`,
      ...montarAlternativas(r, k * t, [
        { valor: k, porque: 'Esse é o número de dobras, não o tempo.' },
        { valor: (alvo / n0) * t, porque: 'Tratou o crescimento como linear.' },
        { valor: (alvo / n0 / 2) * t, porque: 'Dividiu a razão por 2 em vez de aplicar logaritmo.' },
        { valor: (k + 1) * t, porque: 'Contou uma dobra a mais.' }
      ], (v) => `${num(v, 1)} h`)
    };
  }),
  mt('rampa', 'mt-trigonometria', 'MT-H8', 2, (r) => {
    const [ang, s, c] = r.escolha([[30, 0.5, Math.sqrt(3) / 2], [60, Math.sqrt(3) / 2, 0.5], [45, Math.SQRT1_2, Math.SQRT1_2]]);
    const L = r.passo(2, 20, 1), alturaPedida = r() < 0.6;
    const certo = alturaPedida ? L * s : L * c;
    const ctx = r.escolha(['Uma escada', 'Uma rampa', 'Um cabo de sustentação']);
    return {
      enunciado: `${ctx} de ${L} m forma ${ang}° com o chão horizontal. Use √2 ≈ 1,41 e √3 ≈ 1,73.\n\nQual ${alturaPedida ? 'a altura alcançada' : 'a distância horizontal coberta'}?`,
      resolucao: `${alturaPedida ? `sen ${ang}° = h ÷ ${L} → h = ${L} × ${num(s, 3)}` : `cos ${ang}° = d ÷ ${L} → d = ${L} × ${num(c, 3)}`} ≈ **${num(certo, 2)} m**.`,
      ...montarAlternativas(r, certo, [
        { valor: alturaPedida ? L * c : L * s, porque: alturaPedida ? 'Usou o cosseno; a altura é o cateto oposto ao ângulo.' : 'Usou o seno; a distância horizontal é o cateto adjacente.' },
        { valor: L * Math.tan((ang * Math.PI) / 180), porque: 'Usou a tangente com a hipotenusa.' },
        { valor: L / (alturaPedida ? s : c), porque: 'Dividiu em vez de multiplicar.' },
        { valor: (L * ang) / 90, porque: 'Supôs proporcionalidade direta com o ângulo.' }
      ], (v) => `${num(v, 2)} m`)
    };
  }),
  mt('distancia-pontos', 'mt-geometria-analitica', 'MT-H6', 2, (r) => {
    const [dx, dy, d] = r.escolha([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]);
    const x1 = r.int(-5, 5), y1 = r.int(-5, 5), sx = r() < 0.5 ? 1 : -1, sy = r() < 0.5 ? 1 : -1;
    const esc = r.escolha([100, 50, 200]);
    return {
      enunciado: `Num mapa quadriculado em que cada unidade vale ${esc} m, a escola está em (${x1}, ${y1}) e a biblioteca em (${x1 + sx * dx}, ${y1 + sy * dy}).\n\nQual a distância em linha reta entre elas?`,
      resolucao: `Δx = ${dx}, Δy = ${dy}. d = √{${dx}² + ${dy}²} = √{${dx * dx + dy * dy}} = ${d} unidades = **${num(d * esc, 0)} m**.`,
      ...montarAlternativas(r, d * esc, [
        { valor: (dx + dy) * esc, porque: 'Somou Δx e Δy (caminho “em L”), não a linha reta.' },
        { valor: d, porque: 'Esqueceu de aplicar a escala.' },
        { valor: (dx * dx + dy * dy) * esc, porque: 'Esqueceu a raiz quadrada.' },
        { valor: Math.abs(dy - dx) * esc, porque: 'Subtraiu as variações.' }
      ], (v) => `${num(v, 0)} m`)
    };
  }),
  mt('pontos-percentuais', 'mt-graficos-tabelas', 'MT-H25', 2, (r) => {
    const a = r.passo(4, 30, 1); let b = r.passo(4, 40, 1); if (b === a) b += 2;
    const tema = r.escolha(['a taxa de desemprego', 'a taxa de evasão escolar', 'o percentual de domicílios com internet', 'a taxa de inflação anual']);
    const pede = r.escolha(['pp', 'rel']);
    const certo = pede === 'pp' ? b - a : ((b - a) / a) * 100;
    return {
      enunciado: `Um gráfico mostra que ${tema} passou de ${a}% para ${b}%.\n\nA variação foi de ${pede === 'pp' ? 'quantos pontos percentuais' : 'quanto, em termos relativos (percentuais)'}?`,
      resolucao: `Pontos percentuais: ${b} − ${a} = ${b - a} p.p. Variação relativa: ${b - a} ÷ ${a} ≈ ${pct(((b - a) / a) * 100, 1)}. Resposta: **${pede === 'pp' ? `${num(certo, 0)} p.p.` : pct(certo, 1)}**.`,
      ...montarAlternativas(r, certo, [
        { valor: pede === 'pp' ? ((b - a) / a) * 100 : b - a, porque: pede === 'pp' ? 'Calculou a variação relativa, não a diferença em pontos.' : 'Calculou a diferença em pontos percentuais, não a variação relativa.' },
        { valor: pede === 'pp' ? b + a : ((b - a) / b) * 100, porque: pede === 'pp' ? 'Somou as taxas.' : 'Dividiu pelo valor final.' },
        { valor: (b / a) * 100, porque: 'Calculou quanto o valor final representa do inicial.' },
        { valor: Math.abs(certo) / 2, porque: 'Dividiu a variação por 2 sem motivo.' }
      ], (v) => (pede === 'pp' ? `${num(v, 1)} p.p.` : pct(v, 1)), { negativos: true })
    };
  }),
  fi('engate', 'fi-quantidade-movimento', 'CN-H20', 2, (r) => {
    const m1 = r.passo(500, 3000, 250), v1 = r.int(2, 12), m2 = r.passo(500, 3000, 250);
    const certo = (m1 * v1) / (m1 + m2);
    const ctx = r.escolha(['Um vagão', 'Um carrinho de montanha-russa', 'Um caminhão desgovernado']);
    return {
      enunciado: `${ctx} de ${num(m1, 0)} kg, a ${v1} m/s, colide com outro de ${num(m2, 0)} kg, parado, e os dois seguem juntos.\n\nQual a velocidade do conjunto logo após a colisão?`,
      resolucao: `Conservação da quantidade de movimento: ${num(m1, 0)} × ${v1} = (${num(m1, 0)} + ${num(m2, 0)}) · v → v = ${num(m1 * v1, 0)} ÷ ${num(m1 + m2, 0)} ≈ **${num(certo, 2)} m/s**.`,
      ...montarAlternativas(r, certo, [
        { valor: (m1 * v1) / m2, porque: 'Dividiu só pela massa do segundo corpo.' },
        { valor: v1 / 2, porque: 'Supôs que a velocidade cai sempre pela metade.' },
        { valor: v1 * Math.sqrt(m1 / (m1 + m2)), porque: 'Conservou a energia cinética, que não se conserva nesse choque.' },
        { valor: v1, porque: 'Supôs que a velocidade não muda.' }
      ], (v) => `${num(v, 2)} m/s`)
    };
  }),
  fi('impulso', 'fi-quantidade-movimento', 'CN-H20', 2, (r) => {
    const m = r.escolha([0.06, 0.15, 0.4, 0.45, 70, 80]), v = m < 1 ? r.int(10, 40) : r.int(5, 20), dt = m < 1 ? r.escolha([0.01, 0.02, 0.05]) : r.escolha([0.05, 0.1, 0.2, 0.5]);
    const certo = (m * v) / dt;
    const ctx = m < 1 ? r.escolha(['Uma bola de tênis', 'Uma bola de futebol', 'Uma bola de beisebol']) : 'Um motorista (com cinto e airbag)';
    return {
      enunciado: `${ctx} de massa ${num(m, 2)} kg, a ${v} m/s, é parado em ${num(dt, 2)} s.\n\nQual a força média que atua sobre ele(a)?`,
      resolucao: `Teorema do impulso: F·Δt = ΔQ = ${num(m, 2)} × ${v} = ${num(m * v, 2)} kg·m/s. F = ${num(m * v, 2)} ÷ ${num(dt, 2)} = **${num(certo, 0)} N**.`,
      ...montarAlternativas(r, certo, [
        { valor: m * v, porque: 'Calculou a variação da quantidade de movimento, não a força.' },
        { valor: m * v * dt, porque: 'Multiplicou pelo tempo em vez de dividir.' },
        { valor: (m * v * v) / 2, porque: 'Calculou a energia cinética.' },
        { valor: (m * 10 * v) / dt, porque: 'Incluiu a gravidade sem motivo.' }
      ], (v2) => `${num(v2, 1)} N`)
    };
  }),
  fi('gangorra', 'fi-estatica', 'CN-H20', 1, (r) => {
    const p1 = r.passo(200, 800, 50), d1 = r.passo(0.5, 2.5, 0.25);
    let p2 = r.passo(200, 800, 50); if (p2 === p1) p2 += 50;
    const certo = (p1 * d1) / p2;
    return {
      enunciado: `Numa gangorra, uma pessoa de peso ${p1} N senta a ${num(d1, 2)} m do apoio. Onde deve sentar outra pessoa, de peso ${p2} N, do outro lado, para equilibrar?`,
      resolucao: `Equilíbrio de momentos: ${p1} × ${num(d1, 2)} = ${p2} × d → d = ${num(p1 * d1, 1)} ÷ ${p2} = **${num(certo, 2)} m**.`,
      ...montarAlternativas(r, certo, [
        { valor: (p2 * d1) / p1, porque: 'Inverteu a razão entre os pesos.' },
        { valor: d1, porque: 'Supôs a mesma distância, ignorando os pesos.' },
        { valor: (p1 * d1) / (p1 + p2), porque: 'Dividiu pela soma dos pesos.' },
        { valor: (2 * p1 * d1) / p2, porque: 'Dobrou o braço sem motivo.' },
        { valor: p1 * d1, porque: 'Calculou o momento, não a distância.' }
      ], (v) => `${num(v, 2)} m`)
    };
  }),
  fi('inverso-quadrado', 'fi-gravitacao', 'CN-H21', 2, (r) => {
    const k = r.escolha([2, 3, 4, 5, 10]), mm = r.escolha([1, 2, 3]);
    const certo = mm / (k * k);
    return {
      enunciado: `A força gravitacional entre dois corpos vale F. Se a distância entre eles for multiplicada por ${k} e a massa de um deles por ${mm}, a nova força será`,
      resolucao: `F = GMm/d². Massa ×${mm} → força ×${mm}; distância ×${k} → força ÷ ${k * k}. Nova força: ${mm}/${k * k} de F = **${num(certo, 4)}F**.`,
      ...montarAlternativas(r, certo, [
        { valor: mm / k, porque: 'Dividiu pela distância, não pelo quadrado dela.' },
        { valor: mm * k * k, porque: 'Multiplicou pelo quadrado da distância.' },
        { valor: 1 / (k * k), porque: 'Esqueceu a mudança na massa.' },
        { valor: mm * k, porque: 'Tratou a força como diretamente proporcional à distância.' }
      ], (v) => `${num(v, 4)}F`)
    };
  }),
  fi('vazao', 'fi-hidrodinamica', 'CN-H21', 1, (r) => {
    const vol = r.passo(200, 5000, 100), q = r.escolha([5, 10, 12, 15, 20, 25, 30]);
    const certo = vol / q;
    return {
      enunciado: `Uma bomba com vazão de ${q} L/min enche um reservatório vazio de ${num(vol, 0)} litros.\n\nEm quanto tempo ele fica cheio?`,
      resolucao: `Q = V ÷ Δt → Δt = ${num(vol, 0)} ÷ ${q} = **${num(certo, 1)} min** (≈ ${num(certo / 60, 2)} h).`,
      ...montarAlternativas(r, certo, [
        { valor: vol * q, porque: 'Multiplicou volume e vazão.' },
        { valor: certo / 60, porque: 'Converteu para horas e manteve a unidade em minutos.' },
        { valor: q / vol, porque: 'Inverteu a divisão.' },
        { valor: certo * 60, porque: 'Converteu minutos em segundos sem que fosse pedido.' }
      ], (v) => `${num(v, 2)} min`)
    };
  }),
  fi('carnot', 'fi-termodinamica', 'CN-H21', 3, (r) => {
    const tq = r.passo(400, 900, 50), tf = r.passo(250, tq - 100, 25);
    const certo = (1 - tf / tq) * 100;
    return {
      enunciado: `Uma máquina térmica opera entre uma fonte quente a ${tq - 273} °C e uma fria a ${tf - 273} °C.\n\nQual o rendimento máximo teórico (Carnot)?`,
      resolucao: `Em kelvin: T_q = ${tq} K e T_f = ${tf} K. η = 1 − ${tf}/${tq} ≈ **${pct(certo, 1)}**.`,
      ...montarAlternativas(r, certo, [
        { valor: (1 - (tf - 273) / (tq - 273)) * 100, porque: 'Usou as temperaturas em Celsius; Carnot exige kelvin.' },
        { valor: (tf / tq) * 100, porque: 'Calculou a fração rejeitada, não o rendimento.' },
        { valor: 100, porque: 'Nenhuma máquina térmica atinge 100% (2ª lei).' },
        { valor: ((tq - tf) / tf) * 100, porque: 'Dividiu pela temperatura da fonte fria.' }
      ], (v) => pct(v, 1))
    };
  }),
  fi('vergencia', 'fi-optica', 'CN-H1', 2, (r) => {
    const graus = r.escolha([-4, -3, -2.5, -2, -1.5, -0.5, 0.5, 1.5, 2, 2.5, 3, 4]);
    const certo = 100 / Math.abs(graus);
    return {
      enunciado: `A receita de óculos de uma pessoa indica ${graus > 0 ? '+' : '−'}${num(Math.abs(graus), 1)} dioptria${Math.abs(graus) === 1 ? '' : 's'} (“graus”).\n\nQual o tipo de lente e o módulo da distância focal?`,
      resolucao: `V = 1/f → |f| = 1 ÷ ${num(Math.abs(graus), 1)} = ${num(1 / Math.abs(graus), 2)} m = ${num(certo, 0)} cm. Vergência ${graus > 0 ? 'positiva: lente **convergente**' : 'negativa: lente **divergente**'} (${graus > 0 ? 'hipermetropia/presbiopia' : 'miopia'}).`,
      ...montarTextuais(r, { texto: `${graus > 0 ? 'Convergente' : 'Divergente'}, com ${num(certo, 0)} cm` }, [
        { texto: `${graus > 0 ? 'Divergente' : 'Convergente'}, com ${num(certo, 0)} cm`, porque: 'Trocou o tipo de lente: o sinal da vergência indica se ela converge (+) ou diverge (−).' },
        { texto: `${graus > 0 ? 'Convergente' : 'Divergente'}, com ${num(Math.abs(graus) * 100, 0)} cm`, porque: 'Multiplicou em vez de inverter: f = 1/V.' },
        { texto: `${graus > 0 ? 'Convergente' : 'Divergente'}, com ${num(certo / 10, 1)} cm`, porque: 'Errou a conversão de metros para centímetros.' },
        { texto: `${graus > 0 ? 'Divergente' : 'Convergente'}, com ${num(Math.abs(graus) * 100, 0)} cm`, porque: 'Trocou o tipo de lente e não inverteu a vergência.' }
      ])
    };
  }),
  fi('eco', 'fi-acustica', 'CN-H1', 1, (r) => {
    const t = r.escolha([0.2, 0.4, 0.5, 1, 1.5, 2, 3, 4]), meio = r.escolha([['no ar', 340, 'um paredão'], ['na água', 1500, 'o fundo do mar (sonar de um barco)']]);
    const certo = (meio[1] * t) / 2;
    return {
      enunciado: `Um pulso sonoro emitido ${meio[0]} (v = ${num(meio[1], 0)} m/s) volta como eco ${num(t, 1)} s depois, refletido por ${meio[2]}.\n\nA que distância está o obstáculo?`,
      resolucao: `O som vai e volta: 2d = v·t → d = ${num(meio[1], 0)} × ${num(t, 1)} ÷ 2 = **${num(certo, 0)} m**.`,
      ...montarAlternativas(r, certo, [
        { valor: meio[1] * t, porque: 'Esqueceu que o som percorre ida e volta.' },
        { valor: meio[1] / t, porque: 'Dividiu a velocidade pelo tempo.' },
        { valor: (meio[1] * t) / 4, porque: 'Dividiu por 4 sem motivo.' },
        { valor: 2 * meio[1] * t, porque: 'Dobrou o percurso em vez de dividir.' }
      ], (v) => `${num(v, 0)} m`)
    };
  }),
  fi('transformador', 'fi-eletromagnetismo', 'CN-H5', 2, (r) => {
    const u1 = r.escolha([110, 127, 220, 13800]), n1 = r.passo(100, 2000, 100), n2 = r.passo(10, 1000, 10);
    const certo = (u1 * n2) / n1;
    return {
      enunciado: `Um transformador ideal tem ${n1} espiras no primário e ${n2} no secundário. O primário é ligado a ${num(u1, 0)} V de tensão alternada.\n\nA tensão no secundário é de`,
      resolucao: `U₁/U₂ = N₁/N₂ → U₂ = ${num(u1, 0)} × ${n2}/${n1} = **${num(certo, 2)} V** (transformador ${n2 > n1 ? 'elevador' : 'abaixador'}).`,
      ...montarAlternativas(r, certo, [
        { valor: (u1 * n1) / n2, porque: 'Inverteu a razão de espiras.' },
        { valor: u1, porque: 'Supôs que a tensão não muda.' },
        { valor: u1 * (n2 / n1) ** 2, porque: 'Elevou a razão de espiras ao quadrado.' },
        { valor: (u1 * Math.abs(n1 - n2)) / n1, porque: 'Usou a diferença de espiras no lugar das espiras do secundário.' },
        { valor: ((u1 * n2) / n1) * 10, porque: 'Errou uma casa decimal.' }
      ], (v) => `${num(v, 2)} V`)
    };
  }),
  fi('coulomb', 'fi-eletrostatica', 'CN-H21', 2, (r) => {
    const kq = r.escolha([1, 2, 3, 4]), kd = r.escolha([2, 3, 4, 0.5]);
    const certo = kq / (kd * kd);
    return {
      enunciado: `Duas cargas puntiformes se atraem com força F. Uma delas tem o valor multiplicado por ${kq} e a distância entre elas passa a ser ${kd < 1 ? 'a metade' : `${kd} vezes maior`}.\n\nA nova força vale`,
      resolucao: `F ∝ Q₁Q₂/d². Carga ×${kq}; distância ×${num(kd, 1)} → força ÷ ${num(kd * kd, 2)}. Nova força = **${num(certo, 3)}F**.`,
      ...montarAlternativas(r, certo, [
        { valor: kq / kd, porque: 'Dividiu pela distância, e não pelo quadrado dela.' },
        { valor: kq * kd * kd, porque: 'Multiplicou pelo quadrado da distância.' },
        { valor: 1 / (kd * kd), porque: 'Esqueceu a mudança na carga.' },
        { valor: kq * kd, porque: 'Tratou a força como proporcional à distância.' }
      ], (v) => `${num(v, 3)}F`)
    };
  }),
  fi('tempo-luz', 'fi-moderna', 'CN-H1', 1, (r) => {
    const [corpo, d] = r.escolha([['o Sol', 1.5e11], ['a Lua', 3.84e8], ['Marte, numa aproximação máxima', 5.6e10], ['um satélite geoestacionário', 3.6e7], ['Vênus, na maior aproximação', 4.1e10], ['Júpiter, na maior aproximação', 5.9e11], ['a Estação Espacial Internacional (em órbita baixa)', 4e5], ['Saturno, na maior aproximação', 1.2e12]]);
    const certo = d / 3e8;
    return {
      enunciado: `A luz viaja a 3 × 10^{8} m/s no vácuo. A distância até ${corpo} é de cerca de ${sci(d)} m.\n\nQuanto tempo a luz leva para percorrê-la?`,
      resolucao: `t = d ÷ c = ${sci(d)} ÷ (3 × 10^{8}) ≈ **${num(certo, 2)} s**${certo > 60 ? ` (≈ ${num(certo / 60, 1)} min)` : ''}.`,
      ...montarAlternativas(r, certo, [
        { valor: certo * 1000, porque: 'Errou a potência de 10 por um fator 1.000.' },
        { valor: certo / 60, porque: 'Deu o resultado em minutos como se fossem segundos.' },
        { valor: d * 3e8 / 1e24, porque: 'Multiplicou distância e velocidade.' },
        { valor: certo * 2, porque: 'Considerou ida e volta.' }
      ], (v) => `${num(v, 2)} s`)
    };
  }),
  fi('conversao-velocidade', 'fi-grandezas', 'CN-H20', 1, (r) => {
    const kmh = r.escolha([18, 36, 54, 72, 90, 108, 120, 144]), paraMs = r() < 0.6;
    const certo = paraMs ? kmh / 3.6 : kmh;
    const ms = kmh / 3.6;
    return {
      enunciado: paraMs ? `Um radar registra ${kmh} km/h. Quanto é essa velocidade em metros por segundo?` : `Um corredor de elite atinge ${num(ms, 1)} m/s em um trecho. Quanto é isso em km/h?`,
      resolucao: paraMs ? `km/h ÷ 3,6 = m/s: ${kmh} ÷ 3,6 = **${num(certo, 2)} m/s**.` : `m/s × 3,6 = km/h: ${num(ms, 1)} × 3,6 = **${num(certo, 1)} km/h**.`,
      ...montarAlternativas(r, certo, [
        { valor: paraMs ? kmh * 3.6 : ms / 3.6, porque: 'Multiplicou quando devia dividir (ou o contrário).' },
        { valor: paraMs ? kmh / 60 : ms * 60, porque: 'Converteu só horas em minutos.' },
        { valor: paraMs ? kmh / 1000 : ms * 1000, porque: 'Converteu só a distância.' },
        { valor: paraMs ? kmh / 3600 : ms * 3600 / 1, porque: 'Converteu só o tempo.' }
      ], (v) => (paraMs ? `${num(v, 2)} m/s` : `${num(v, 1)} km/h`))
    };
  }),
  qu('particulas', 'qu-atomo', 'CN-H24', 1, (r) => {
    const [s, z, a, q] = r.escolha([['Na', 11, 23, 1], ['Mg', 12, 24, 2], ['Al', 13, 27, 3], ['Cl', 17, 35, -1], ['O', 8, 16, -2], ['S', 16, 32, -2], ['Ca', 20, 40, 2], ['K', 19, 39, 1], ['Fe', 26, 56, 3], ['F', 9, 19, -1], ['N', 7, 14, -3]]);
    const pede = r.escolha(['eletrons', 'neutrons']);
    const certo = pede === 'eletrons' ? z - q : a - z;
    const ion = `${s}${Math.abs(q) > 1 ? Math.abs(q) : ''}${q > 0 ? '⁺' : '⁻'}`;
    return {
      enunciado: `O íon ${ion} vem de um átomo com número atômico ${z} e número de massa ${a}.\n\nQuantos ${pede === 'eletrons' ? 'elétrons' : 'nêutrons'} ele tem?`,
      resolucao: `${pede === 'eletrons' ? `Prótons = ${z}. ${q > 0 ? `Cátion perdeu ${q}` : `Ânion ganhou ${-q}`} elétron(s): ${z} ${q > 0 ? '−' : '+'} ${Math.abs(q)} = **${certo}**.` : `Nêutrons = A − Z = ${a} − ${z} = **${certo}** (a carga do íon não muda o núcleo).`}`,
      ...montarAlternativas(r, certo, [
        { valor: pede === 'eletrons' ? z + q : a - z + q, porque: pede === 'eletrons' ? 'Trocou o sentido: cátion perde, ânion ganha elétrons.' : 'Achou que a carga do íon muda os nêutrons.' },
        { valor: pede === 'eletrons' ? z : a, porque: pede === 'eletrons' ? 'Esqueceu a carga do íon.' : 'Usou o número de massa.' },
        { valor: pede === 'eletrons' ? a - z : z, porque: pede === 'eletrons' ? 'Calculou os nêutrons.' : 'Usou o número atômico.' },
        { valor: pede === 'eletrons' ? a : a + z, porque: pede === 'eletrons' ? 'Usou o número de massa.' : 'Somou o número de massa e o número atômico em vez de subtrair.' }
      ], (v) => num(v, 0))
    };
  }),
  qu('hess', 'qu-termoquimica', 'CN-H24', 2, (r) => {
    const dh = r.escolha([-890, -572, -393, -286, -242, 178, 131, 92, -46, 68]), k = r.escolha([2, 3, 0.5]), inverte = r() < 0.6;
    const certo = (inverte ? -dh : dh) * k;
    return {
      enunciado: `A reação A → B tem ΔH = ${dh > 0 ? '+' : '−'}${Math.abs(dh)} kJ. Qual o ΔH da reação ${inverte ? `${k === 0.5 ? '½' : k} B → ${k === 0.5 ? '½' : k} A` : `${k === 0.5 ? '½' : k} A → ${k === 0.5 ? '½' : k} B`}?`,
      resolucao: `${inverte ? 'Inverter a equação troca o sinal do ΔH. ' : ''}Multiplicar os coeficientes por ${num(k, 1)} multiplica o ΔH: ${inverte ? `−(${dh})` : dh} × ${num(k, 1)} = **${certo > 0 ? '+' : ''}${num(certo, 1)} kJ**.`,
      ...montarAlternativas(r, certo, [
        { valor: (inverte ? dh : -dh) * k, porque: inverte ? 'Esqueceu de trocar o sinal ao inverter.' : 'Trocou o sinal sem inverter a equação.' },
        { valor: inverte ? -dh : dh, porque: 'Esqueceu de multiplicar pelo coeficiente.' },
        { valor: (inverte ? -dh : dh) / k, porque: 'Dividiu em vez de multiplicar.' },
        { valor: (inverte ? -dh : dh) + k, porque: 'Somou o coeficiente ao ΔH.' }
      ], (v) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${num(Math.abs(v), 1)} kJ`, { negativos: true })
    };
  }),
  qu('ddp-pilha', 'qu-eletroquimica', 'CN-H25', 2, (r) => {
    const pot = [['Zn', -0.76], ['Fe', -0.44], ['Ni', -0.25], ['Pb', -0.13], ['Cu', 0.34], ['Ag', 0.8], ['Mg', -2.37], ['Al', -1.66]];
    let a = r.escolha(pot), b = r.escolha(pot); while (a[0] === b[0]) b = r.escolha(pot);
    const [an, ca] = a[1] < b[1] ? [a, b] : [b, a];
    const certo = ca[1] - an[1];
    return {
      enunciado: `Monta-se uma pilha com eletrodos de ${a[0]} e ${b[0]}. Potenciais-padrão de redução: ${a[0]} = ${num(a[1], 2)} V; ${b[0]} = ${num(b[1], 2)} V.\n\nQual a ddp da pilha (em condições-padrão)?`,
      resolucao: `Reduz quem tem o maior potencial (${ca[0]}, cátodo); oxida o outro (${an[0]}, ânodo). ΔE = E_cátodo − E_ânodo = ${num(ca[1], 2)} − (${num(an[1], 2)}) = **${num(certo, 2)} V**.`,
      ...montarAlternativas(r, certo, [
        { valor: Math.abs(ca[1] + an[1]), porque: 'Somou os potenciais em vez de subtrair.' },
        { valor: -certo, porque: 'Inverteu cátodo e ânodo (ddp negativa indica reação não espontânea).' },
        { valor: Math.abs(ca[1]), porque: 'Usou só o potencial do cátodo.' },
        { valor: certo / 2, porque: 'Dividiu por 2 sem motivo.' }
      ], (v) => `${num(v, 2)} V`, { negativos: true })
    };
  }),
  bi('codons', 'bi-acidos-nucleicos', 'CN-H13', 1, (r) => {
    const aa = r.int(50, 600), pede = r.escolha(['bases', 'codons']);
    const certo = pede === 'bases' ? aa * 3 : aa;
    return {
      enunciado: `Uma proteína tem ${aa} aminoácidos. Desconsiderando o códon de parada, quantos ${pede === 'bases' ? 'nucleotídeos (bases) do RNA mensageiro' : 'códons do RNA mensageiro'} codificam essa proteína?`,
      resolucao: `Cada aminoácido corresponde a 1 códon, e cada códon tem 3 bases. ${pede === 'bases' ? `${aa} × 3 = **${certo} bases**.` : `**${certo} códons**.`}`,
      ...montarAlternativas(r, certo, [
        { valor: pede === 'bases' ? aa : aa * 3, porque: pede === 'bases' ? 'Contou códons, não bases.' : 'Contou bases, não códons.' },
        { valor: aa * 2, porque: 'Usou 2 bases por aminoácido.' },
        { valor: aa * 6, porque: 'Contou as duas fitas do DNA, mas o RNAm é uma fita só.' },
        { valor: aa / 3, porque: 'Dividiu por 3 em vez de multiplicar.' }
      ], (v) => num(v, 0))
    };
  }),
  bi('cromossomos', 'bi-divisao', 'CN-H13', 2, (r) => {
    const [ser, n2] = r.escolha([['humano', 46], ['cão', 78], ['gato', 38], ['milho', 20], ['drosófila', 8], ['ervilha', 14], ['cavalo', 64]]);
    const proc = r.escolha(['mitose', 'meiose']);
    const certo = proc === 'mitose' ? n2 : n2 / 2;
    return {
      enunciado: `Uma célula somática de ${ser} tem 2n = ${n2} cromossomos. Após a ${proc} completa, quantos cromossomos terá cada célula-filha?`,
      resolucao: proc === 'mitose' ? `A mitose mantém o número: 2n → 2n = **${certo}**.` : `A meiose reduz à metade: 2n → n = **${certo}** (são formados gametas ou esporos).`,
      ...montarAlternativas(r, certo, [
        { valor: proc === 'mitose' ? n2 / 2 : n2, porque: proc === 'mitose' ? 'Confundiu com a meiose.' : 'Confundiu com a mitose.' },
        { valor: n2 * 2, porque: 'Dobrou o número de cromossomos.' },
        { valor: n2 / 4, porque: 'Dividiu pelo número de células formadas na meiose.' },
        { valor: n2 - 2, porque: 'Subtraiu os cromossomos sexuais sem motivo.' }
      ], (v) => num(v, 0))
    };
  })
];
// RNCWEB
