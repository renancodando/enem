// Modelos paramétricos de Matemática. Cada modelo varia contexto e números; distratores saem de erros típicos. RNCWEB
import { montarAlternativas, num, real, pct, NOMES, CIDADES } from './base.js';

const m = (id, topico, habilidade, dificuldade, aula, gerar) => ({ id: `g-mt-${id}`, area: 'matematica', disciplina: 'matematica', topico, habilidade, dificuldade, aula, gerar });

export default [
  m('desconto', 'mt-porcentagem', 'MT-H3', 1, 'mt-porcentagem', (r) => {
    const item = r.escolha([['uma mochila', 160], ['um par de tênis', 240], ['uma bicicleta', 900], ['um celular', 1200], ['um livro', 60], ['uma cadeira', 350]]);
    const preco = r.passo(item[1] * 0.6, item[1] * 1.4, 10);
    const d = r.escolha([5, 10, 12, 15, 20, 25, 30, 35, 40]);
    const certo = preco * (1 - d / 100);
    return {
      enunciado: `Uma loja oferece ${d}% de desconto à vista em ${item[0]} que custa ${real(preco)}.\n\nQuanto um cliente pagará à vista?`,
      resolucao: `Desconto de ${d}% significa pagar ${100 - d}% do preço: ${real(preco)} × ${num(1 - d / 100, 2)} = **${real(certo)}**.`,
      ...montarAlternativas(r, certo, [
        { valor: preco * d / 100, porque: 'É o valor do desconto, não o preço final.' },
        { valor: preco - d, porque: `Subtraiu ${d} reais em vez de ${d}% do preço.` },
        { valor: preco * (1 + d / 100), porque: 'Aplicou um acréscimo em vez de desconto.' },
        { valor: preco * (1 - d / 200), porque: 'Aplicou só metade do desconto.' }
      ], real)
    };
  }),
  m('sucessivos', 'mt-porcentagem', 'MT-H4', 2, 'mt-porcentagem', (r) => {
    const a = r.escolha([5, 10, 15, 20, 25, 30]);
    const b = r.escolha([5, 10, 15, 20, 25, 30]);
    const produto = r.escolha(['o preço da gasolina', 'a conta de água', 'o aluguel', 'o valor da passagem', 'o preço da cesta básica']);
    const certo = ((1 + a / 100) * (1 + b / 100) - 1) * 100;
    return {
      enunciado: `Em uma cidade, ${produto} subiu ${a}% em um mês e mais ${b}% no mês seguinte.\n\nO aumento acumulado nesses dois meses foi de`,
      resolucao: `Aumentos sucessivos multiplicam fatores: ${num(1 + a / 100)} × ${num(1 + b / 100)} = ${num(1 + certo / 100, 4)}. Aumento acumulado: **${pct(certo, 2)}**.`,
      ...montarAlternativas(r, certo, [
        { valor: a + b, porque: 'Somou as porcentagens; o segundo aumento incide sobre o valor já aumentado.' },
        { valor: (a + b) / 2, porque: 'Calculou a média das taxas.' },
        { valor: a * b / 100, porque: 'Considerou apenas o “juro sobre juro”, sem os aumentos.' },
        { valor: (1 - (1 - a / 100) * (1 - b / 100)) * 100, porque: 'Tratou os aumentos como descontos sucessivos.' }
      ], (v) => pct(v, 2))
    };
  }),
  m('valor-original', 'mt-porcentagem', 'MT-H3', 2, 'mt-porcentagem', (r) => {
    const i = r.escolha([10, 12, 20, 25, 40, 50]);
    const original = r.passo(40, 400, 20);
    const novo = original * (1 + i / 100);
    const coisa = r.escolha(['a mensalidade de um curso', 'o preço de um ingresso', 'a tarifa de um serviço', 'o valor de uma assinatura']);
    return {
      enunciado: `Após um reajuste de ${i}%, ${coisa} passou a custar ${real(novo)}.\n\nQual era o valor antes do reajuste?`,
      resolucao: `Valor antigo × ${num(1 + i / 100)} = ${real(novo)}. Logo, valor antigo = ${real(novo)} ÷ ${num(1 + i / 100)} = **${real(original)}**.`,
      ...montarAlternativas(r, original, [
        { valor: novo * (1 - i / 100), porque: `Aplicou ${i}% de desconto sobre o valor novo; isso não desfaz o aumento.` },
        { valor: novo - i, porque: `Subtraiu ${i} reais.` },
        { valor: novo * i / 100, porque: 'Calculou o reajuste sobre o valor novo.' },
        { valor: novo * (1 + i / 100), porque: 'Aplicou o reajuste de novo.' },
        { valor: novo / (1 - i / 100), porque: 'Dividiu por (1 − taxa), como se o reajuste tivesse sido um desconto.' }
      ], real)
    };
  }),
  m('variacao', 'mt-porcentagem', 'MT-H1', 2, 'mt-porcentagem', (r) => {
    const ini = r.passo(20, 80, 2);
    const delta = r.escolha([-0.5, -0.4, -0.25, -0.2, -0.1, 0.1, 0.2, 0.25, 0.4, 0.5]);
    const fim = ini * (1 + delta);
    const tema = r.escolha(['o número de matrículas em um curso técnico', 'a quantidade de focos de queimada registrados', 'o número de leitores de uma biblioteca', 'a produção mensal de uma cooperativa (em toneladas)']);
    return {
      enunciado: `Entre dois anos, ${tema} passou de ${num(ini)} para ${num(fim)}.\n\nA variação percentual nesse período foi de`,
      resolucao: `Variação = (${num(fim)} − ${num(ini)}) ÷ ${num(ini)} = ${num(fim - ini)} ÷ ${num(ini)} = **${delta > 0 ? '+' : '−'}${pct(Math.abs(delta) * 100, 0)}**.`,
      ...montarAlternativas(r, delta * 100, [
        { valor: (fim - ini) / fim * 100, porque: 'Dividiu pela quantidade final, e não pela inicial.' },
        { valor: fim - ini, porque: 'Usou a diferença absoluta como se fosse porcentagem.' },
        { valor: (fim / ini) * 100, porque: 'Calculou quanto o valor final representa do inicial, não a variação.' },
        { valor: -delta * 100, porque: 'Trocou o sentido da variação.' }
      ], (v) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${pct(Math.abs(v), 1)}`, { negativos: true })
    };
  }),
  m('mistura', 'mt-razao-proporcao', 'MT-H16', 1, 'mt-razao-proporcao', (r) => {
    const [a, b] = r.escolha([[2, 3], [2, 5], [3, 4], [3, 5], [2, 7], [3, 7], [4, 5], [3, 8]]);
    const total = (a + b) * r.int(2, 8);
    const ctx = r.escolha([['concentrado de suco', 'água', 'litros'], ['cimento', 'areia', 'baldes'], ['tinta branca', 'tinta azul', 'litros']]);
    const certo = total * a / (a + b);
    return {
      enunciado: `Uma receita indica ${a} parte(s) de ${ctx[0]} para ${b} partes de ${ctx[1]}. Serão preparados ${total} ${ctx[2]} da mistura pronta.\n\nQuantos ${ctx[2]} de ${ctx[0]} serão usados?`,
      resolucao: `Cada “porção” tem ${a} + ${b} = ${a + b} partes. ${total} ÷ ${a + b} = ${num(total / (a + b))} por parte. ${ctx[0][0].toUpperCase() + ctx[0].slice(1)}: ${a} × ${num(total / (a + b))} = **${num(certo)}**.`,
      ...montarAlternativas(r, certo, [
        { valor: total * a / b, porque: `Usou a razão ${a}:${b} sobre o total, esquecendo que o total inclui as duas partes.` },
        { valor: total * b / (a + b), porque: `Calculou a quantidade de ${ctx[1]}.` },
        { valor: total / a, porque: 'Dividiu o total pelo número de partes do primeiro componente.' },
        { valor: total / (a + b), porque: 'Calculou o valor de uma única parte.' },
        { valor: total - a, porque: 'Subtraiu o número de partes do total.' }
      ], (v) => `${num(v)} ${ctx[2]}`)
    };
  }),
  m('inversa', 'mt-razao-proporcao', 'MT-H16', 2, 'mt-razao-proporcao', (r) => {
    const t1 = r.int(4, 12);
    const n1 = r.int(3, 9);
    let n2 = r.int(2, 15);
    if (n2 === n1) n2 += 2;
    const prod = n1 * t1;
    const ctx = r.escolha([['pintores', 'pintam um muro', 'horas'], ['máquinas iguais', 'colhem uma plantação', 'dias'], ['torneiras iguais', 'enchem um reservatório', 'horas'], ['voluntários', 'limpam uma praia', 'horas']]);
    const certo = prod / n2;
    return {
      enunciado: `${n1} ${ctx[0]} ${ctx[1]} em ${t1} ${ctx[2]}, todos no mesmo ritmo.\n\nEm quanto tempo ${n2} ${ctx[0]} fariam o mesmo serviço?`,
      resolucao: `Mais ${ctx[0]} → menos tempo: grandezas inversamente proporcionais. O produto é constante: ${n1} × ${t1} = ${n2} × t → t = ${prod} ÷ ${n2} = **${num(certo)} ${ctx[2]}**.`,
      ...montarAlternativas(r, certo, [
        { valor: t1 * n2 / n1, porque: 'Usou regra de três direta.' },
        { valor: t1 + (n1 - n2), porque: 'Somou ou subtraiu a diferença de pessoas/máquinas ao tempo.' },
        { valor: prod, porque: 'Calculou o produto, que é o “total de trabalho”, e não o tempo.' },
        { valor: t1 / 2, porque: 'Supôs que o tempo cai sempre pela metade.' },
        { valor: t1, porque: 'Supôs que o tempo não depende da quantidade de trabalhadores.' },
        { valor: 2 * t1, porque: 'Dobrou o tempo sem relação com a mudança na equipe.' }
      ], (v) => `${num(v)} ${ctx[2]}`)
    };
  }),
  m('composta', 'mt-razao-proporcao', 'MT-H16', 3, 'mt-razao-proporcao', (r) => {
    const maq = r.int(2, 6), dias = r.int(3, 8), pecas = maq * dias * r.passo(50, 200, 10);
    let maq2 = r.int(2, 9), dias2 = r.int(2, 10);
    if (maq2 === maq) maq2 += 1;
    if (dias2 === dias) dias2 += 1;
    const certo = pecas * (maq2 / maq) * (dias2 / dias);
    return {
      enunciado: `${maq} impressoras 3D iguais produzem ${num(pecas, 0)} peças em ${dias} dias. Mantido o ritmo, quantas peças ${maq2} impressoras produzem em ${dias2} dias?`,
      resolucao: `Peças são diretamente proporcionais a impressoras e a dias: ${num(pecas, 0)} × [[${maq2} | ${maq}]] × [[${dias2} | ${dias}]] = **${num(certo, 0)} peças**.`,
      ...montarAlternativas(r, certo, [
        { valor: pecas * (maq2 / maq), porque: 'Considerou só a mudança no número de impressoras.' },
        { valor: pecas * (dias2 / dias), porque: 'Considerou só a mudança no número de dias.' },
        { valor: pecas * (maq / maq2) * (dias2 / dias), porque: 'Tratou impressoras como inversamente proporcionais.' },
        { valor: pecas * (maq2 / maq) * (dias / dias2), porque: 'Tratou os dias como inversamente proporcionais.' },
        { valor: pecas * (maq2 / maq + dias2 / dias), porque: 'Somou os fatores de correção em vez de multiplicá-los.' }
      ], (v) => `${num(v, 0)} peças`)
    };
  }),
  m('juros-simples', 'mt-financeira', 'MT-H3', 1, 'mt-financeira', (r) => {
    const c = r.passo(500, 5000, 100), i = r.escolha([0.5, 1, 1.5, 2, 2.5, 3]), t = r.int(3, 18);
    const certo = c * (1 + i / 100 * t);
    return {
      enunciado: `${r.escolha(NOMES)} emprestou ${real(c)} a um parente, combinando juros simples de ${num(i, 1)}% ao mês por ${t} meses.\n\nQual o valor total a receber no fim do prazo?`,
      resolucao: `J = C · i · t = ${real(c)} × ${num(i / 100, 3)} × ${t} = ${real(c * i / 100 * t)}. M = C + J = **${real(certo)}**.`,
      ...montarAlternativas(r, certo, [
        { valor: c * i / 100 * t, porque: 'Calculou só os juros, sem somar o capital.' },
        { valor: c * (1 + i / 100) ** t, porque: 'Usou juros compostos, mas o combinado foi juros simples.' },
        { valor: c * (1 + i / 100), porque: 'Aplicou a taxa uma única vez.' },
        { valor: c * (1 + i * t), porque: 'Usou a taxa como número inteiro, sem dividir por 100.' }
      ], real)
    };
  }),
  m('juros-compostos', 'mt-financeira', 'MT-H21', 2, 'mt-financeira', (r) => {
    const c = r.passo(1000, 10000, 500), i = r.escolha([2, 5, 10, 20]), t = r.escolha([2, 3]);
    const fator = (1 + i / 100) ** t;
    const certo = c * fator;
    return {
      enunciado: `Uma dívida de ${real(c)} cresce a juros compostos de ${i}% ao mês, sem pagamentos. Use ${num(1 + i / 100)}^${t} = ${num(fator, 4)}.\n\nApós ${t} meses, a dívida será de`,
      resolucao: `M = C(1 + i)^t = ${real(c)} × ${num(fator, 4)} = **${real(certo)}**.`,
      ...montarAlternativas(r, certo, [
        { valor: c * (1 + i / 100 * t), porque: 'Calculou juros simples.' },
        { valor: c * (1 + i / 100), porque: 'Aplicou só um mês de juros.' },
        { valor: c * fator - c, porque: 'Calculou apenas os juros, não o total devido.' },
        { valor: c * fator * (1 + i / 100), porque: 'Aplicou um mês a mais de juros.' }
      ], real)
    };
  }),
  m('tarifa', 'mt-funcao-afim', 'MT-H19', 1, 'mt-funcao-afim', (r) => {
    const fixo = r.passo(3, 12, 0.5), porKm = r.passo(1.2, 3.6, 0.2), km = r.int(3, 25);
    const servico = r.escolha(['Um aplicativo de transporte', 'Uma cooperativa de táxi', 'Um serviço de mototáxi']);
    const certo = fixo + porKm * km;
    return {
      enunciado: `${servico} cobra ${real(fixo)} de tarifa fixa mais ${real(porKm)} por quilômetro rodado.\n\nQuanto custa uma corrida de ${km} km?`,
      resolucao: `V(x) = ${num(porKm)}x + ${num(fixo)}. V(${km}) = ${num(porKm)} × ${km} + ${num(fixo)} = **${real(certo)}**.`,
      ...montarAlternativas(r, certo, [
        { valor: porKm * km, porque: 'Esqueceu a tarifa fixa.' },
        { valor: (fixo + porKm) * km, porque: 'Cobrou a tarifa fixa por quilômetro.' },
        { valor: fixo * km + porKm, porque: 'Trocou o valor fixo com o valor por quilômetro.' },
        { valor: fixo + porKm, porque: 'Calculou o valor de apenas 1 km.' }
      ], real)
    };
  }),
  m('planos', 'mt-funcao-afim', 'MT-H21', 2, 'mt-funcao-afim', (r) => {
    const fixoA = r.passo(20, 60, 5), varA = r.passo(0.3, 1.2, 0.1);
    const varB = r.passo(0.05, varA - 0.15, 0.05);
    const x = r.passo(20, 120, 10);
    const fixoB = fixoA + (varA - varB) * x;
    return {
      enunciado: `Dois planos de telefonia: **A** custa ${real(fixoA)} por mês mais ${real(varA)} por minuto; **B** custa ${real(fixoB)} por mês mais ${real(varB)} por minuto.\n\nA partir de quantos minutos mensais o plano B fica mais barato que o A?`,
      resolucao: `Igualando: ${num(fixoA)} + ${num(varA)}x = ${num(fixoB)} + ${num(varB)}x → ${num(varA - varB)}x = ${num(fixoB - fixoA)} → x = **${num(x, 0)} minutos**. Acima disso, B é mais barato.`,
      ...montarAlternativas(r, x, [
        { valor: fixoB / varA, porque: 'Dividiu a mensalidade de B pelo preço do minuto de A, ignorando as outras partes.' },
        { valor: (fixoB - fixoA) / varA, porque: 'Dividiu a diferença das mensalidades só pelo minuto de A.' },
        { valor: (fixoB + fixoA) / (varA - varB), porque: 'Somou as mensalidades em vez de subtrair.' },
        { valor: fixoB / varB, porque: 'Usou apenas os dados do plano B.' }
      ], (v) => `${num(v, 0)} minutos`)
    };
  }),
  m('taxa-variacao', 'mt-funcao-afim', 'MT-H20', 2, 'mt-funcao-afim', (r) => {
    const a = r.escolha([-12, -8, -5, -4, -3, 2, 3, 4, 5, 6, 8, 15]);
    const b = r.passo(20, 300, 10);
    const x1 = r.int(1, 5), x2 = x1 + r.int(2, 8);
    const ctx = r.escolha([['o nível de um reservatório (em cm)', 'dia', 'no'], ['a altura de uma muda (em mm)', 'semana', 'na'], ['o saldo de uma conta (em reais)', 'mês', 'no']]);
    return {
      enunciado: `O gráfico de uma função afim mostra ${ctx[0]}: ${ctx[2]} ${ctx[1]} ${x1}, o valor era ${num(a * x1 + b)}; ${ctx[2]} ${ctx[1]} ${x2}, era ${num(a * x2 + b)}.\n\nA taxa de variação por ${ctx[1]} é`,
      resolucao: `a = Δy ÷ Δx = (${num(a * x2 + b)} − ${num(a * x1 + b)}) ÷ (${x2} − ${x1}) = ${num(a * (x2 - x1))} ÷ ${x2 - x1} = **${num(a)}** por ${ctx[1]}.`,
      ...montarAlternativas(r, a, [
        { valor: a * (x2 - x1), porque: 'Calculou a variação total, sem dividir pelo número de períodos.' },
        { valor: (x2 - x1) / a, porque: 'Inverteu a razão (Δx ÷ Δy).' },
        { valor: (a * x2 + b) / x2, porque: 'Dividiu o valor final pelo tempo, como se a função fosse linear.' },
        { valor: -a, porque: 'Errou o sinal da variação.' }
      ], (v) => num(v, 2), { negativos: true })
    };
  }),
  m('vertice', 'mt-funcao-quadratica', 'MT-H21', 2, 'mt-funcao-quadratica', (r) => {
    const a = -r.escolha([1, 2, 4, 5]), xv = r.int(2, 12), yv = r.passo(50, 900, 10);
    const b = -2 * a * xv, c = yv + a * xv * xv;
    const f = (x) => a * x * x + b * x + c;
    const termo = (v) => `${v >= 0 ? '+' : '−'} ${Math.abs(v)}`;
    const expr = `${a === -1 ? '−' : `−${-a}`}x² + ${b}x ${termo(c)}`;
    const ctx = r.escolha([['O lucro diário, em reais, de uma barraca de feira', 'x é a quantidade de dezenas de produtos vendidos', 'o lucro máximo'], ['A altura, em metros, de um projétil', 'x é o tempo, em segundos', 'a altura máxima'], ['A receita mensal, em milhares de reais, de uma pequena empresa', 'x é o preço unitário, em reais', 'a receita máxima']]);
    return {
      enunciado: `${ctx[0]} é dada por f(x) = ${expr}, em que ${ctx[1]}.\n\nO valor de ${ctx[2]} é`,
      resolucao: `x_{v} = −b ÷ 2a = −${b} ÷ (${2 * a}) = ${xv}. Substituindo: f(${xv}) = **${num(yv, 0)}**. (Também dá para usar y_{v} = −Δ ÷ 4a.)`,
      ...montarAlternativas(r, yv, [
        { valor: xv, porque: 'Esse é o x do vértice (onde ocorre o máximo), não o valor máximo.' },
        { valor: c, porque: 'Usou o termo independente, que é o valor de f em x = 0.' },
        { valor: 2 * yv, porque: 'Usou −Δ ÷ 2a no lugar de −Δ ÷ 4a.' },
        { valor: f(xv / 2), porque: 'Usou x = −b ÷ 4a como abscissa do vértice.' },
        { valor: yv - 2 * a * xv * xv, porque: 'Errou o sinal do termo em x² ao substituir.' }
      ], (v) => num(v, 0))
    };
  }),
  m('raizes', 'mt-funcao-quadratica', 'MT-H21', 2, 'mt-funcao-quadratica', (r) => {
    const t = r.passo(1, 10, 0.5), k = 5;
    const v0 = k * t;
    const ctx = r.escolha(['Uma bola é chutada para cima', 'Um foguete de garrafa PET é lançado verticalmente', 'Uma pedra é arremessada para o alto', 'Um golfinho salta da água']);
    return {
      enunciado: `${ctx} e sua altura, em metros, é h(t) = −${k}t² + ${num(v0, 1)}t, com t em segundos.${ctx.includes('golfinho') ? ' (h = 0 é o nível da água.)' : ''}\n\nApós quantos segundos a bola volta ao chão?`,
      resolucao: `h(t) = 0 → t(−${k}t + ${num(v0, 1)}) = 0 → t = 0 ou t = ${num(v0, 1)} ÷ ${k} = **${num(t, 1)} s**.`,
      ...montarAlternativas(r, t, [
        { valor: t / 2, porque: 'Esse é o instante da altura máxima (vértice).' },
        { valor: v0, porque: 'Confundiu o coeficiente b com o tempo.' },
        { valor: v0 * t / 2 - k * (t / 2) ** 2, porque: 'Calculou a altura máxima, não o tempo.' },
        { valor: 2 * t, porque: 'Dobrou o tempo correto.' }
      ], (v) => `${num(v, 2)} s`)
    };
  }),
  m('media', 'mt-estatistica', 'MT-H27', 1, 'mt-estatistica', (r) => {
    const n = r.int(5, 7);
    const dados = Array.from({ length: n }, () => r.int(2, 10));
    const soma = dados.reduce((s, v) => s + v, 0);
    const certo = soma / n;
    const ord = [...dados].sort((x, y) => x - y);
    const mediana = n % 2 ? ord[(n - 1) / 2] : (ord[n / 2 - 1] + ord[n / 2]) / 2;
    return {
      enunciado: `As notas de ${r.escolha(NOMES)} em ${n} atividades foram: ${dados.join('; ')}.\n\nA média aritmética dessas notas é`,
      resolucao: `Soma = ${soma}. Média = ${soma} ÷ ${n} = **${num(certo, 2)}**.`,
      ...montarAlternativas(r, certo, [
        { valor: mediana, porque: 'Essa é a mediana (valor central), não a média.' },
        { valor: soma / (n - 1), porque: 'Dividiu por uma quantidade a menos.' },
        { valor: (Math.max(...dados) + Math.min(...dados)) / 2, porque: 'Fez a média só entre o maior e o menor valor.' },
        { valor: soma, porque: 'Esqueceu de dividir pela quantidade de notas.' },
        { valor: soma / (n + 1), porque: 'Dividiu por uma quantidade a mais.' }
      ], (v) => num(v, 2))
    };
  }),
  m('mediana', 'mt-estatistica', 'MT-H27', 1, 'mt-estatistica', (r) => {
    const n = r.escolha([6, 7, 8, 9]);
    const dados = Array.from({ length: n }, () => r.int(5, 60));
    const ord = [...dados].sort((x, y) => x - y);
    const certo = n % 2 ? ord[(n - 1) / 2] : (ord[n / 2 - 1] + ord[n / 2]) / 2;
    const media = dados.reduce((s, v) => s + v, 0) / n;
    return {
      enunciado: `Os tempos de deslocamento, em minutos, de ${n} estudantes até a escola são: ${dados.join(', ')}.\n\nA mediana desses tempos é`,
      resolucao: `Em ordem: ${ord.join(', ')}. ${n % 2 ? `O termo central (${(n + 1) / 2}º) é **${num(certo)} min**.` : `Com ${n} valores, a mediana é a média dos dois centrais: (${ord[n / 2 - 1]} + ${ord[n / 2]}) ÷ 2 = **${num(certo)} min**.`}`,
      ...montarAlternativas(r, certo, [
        { valor: n % 2 ? dados[(n - 1) / 2] : (dados[n / 2 - 1] + dados[n / 2]) / 2, porque: 'Pegou o valor central sem ordenar os dados.' },
        { valor: media, porque: 'Calculou a média, não a mediana.' },
        { valor: ord[n - 1] - ord[0], porque: 'Calculou a amplitude.' },
        { valor: n % 2 ? ord[(n + 1) / 2] : ord[n / 2], porque: n % 2 ? 'Pegou o termo seguinte ao central.' : 'Pegou só um dos dois termos centrais, sem fazer a média.' },
        { valor: ord[Math.floor(n / 2)] + 1, porque: 'Errou a posição do termo central.' }
      ], (v) => `${num(v, 1)} min`)
    };
  }),
  m('ponderada', 'mt-estatistica', 'MT-H28', 2, 'mt-estatistica', (r) => {
    const notas = [r.int(3, 6), r.int(7, 8), r.int(9, 10)].sort(() => r() - 0.5);
    const pesos = r.escolha([[1, 2, 3], [2, 3, 5], [1, 2, 4], [1, 3, 4], [2, 3, 4], [1, 1, 2], [3, 2, 1], [4, 1, 2]]).slice();
    if (pesos[0] === pesos[2]) pesos.reverse();
    const sp = pesos.reduce((s, v) => s + v, 0);
    const certo = notas.reduce((s, v, i) => s + v * pesos[i], 0) / sp;
    return {
      enunciado: `Em um processo seletivo, a nota final é a média ponderada de três provas com pesos ${pesos.join(', ')}. Uma candidata tirou ${notas.join(', ')}, respectivamente.\n\nSua nota final é`,
      resolucao: `(${notas.map((n, i) => `${n}×${pesos[i]}`).join(' + ')}) ÷ ${sp} = ${notas.reduce((s, v, i) => s + v * pesos[i], 0)} ÷ ${sp} = **${num(certo, 2)}**.`,
      ...montarAlternativas(r, certo, [
        { valor: notas.reduce((s, v) => s + v, 0) / 3, porque: 'Calculou a média simples, ignorando os pesos.' },
        { valor: notas.reduce((s, v, i) => s + v * pesos[i], 0) / 3, porque: 'Dividiu pelo número de provas, e não pela soma dos pesos.' },
        { valor: notas.reduce((s, v, i) => s + v * pesos[2 - i], 0) / sp, porque: 'Associou os pesos às provas na ordem inversa.' },
        { valor: notas.reduce((s, v, i) => s + v * pesos[i], 0), porque: 'Esqueceu de dividir pela soma dos pesos.' }
      ], (v) => num(v, 2))
    };
  }),
  m('prob-urna', 'mt-probabilidade', 'MT-H28', 1, 'mt-probabilidade', (r) => {
    const a = r.int(2, 9), b = r.int(2, 9), c = r.int(1, 6);
    const cores = r.escolha([['azuis', 'verdes', 'amarelas'], ['vermelhas', 'brancas', 'pretas']]);
    const certo = a / (a + b + c) * 100;
    return {
      enunciado: `Uma urna tem ${a} bolas ${cores[0]}, ${b} ${cores[1]} e ${c} ${cores[2]}. Uma bola é sorteada ao acaso.\n\nA probabilidade de ela ser ${cores[0].slice(0, -1)} é de, aproximadamente,`,
      resolucao: `P = favoráveis ÷ possíveis = ${a} ÷ ${a + b + c} ≈ **${pct(certo, 1)}**.`,
      ...montarAlternativas(r, certo, [
        { valor: a / (b + c) * 100, porque: 'Dividiu pelas bolas das outras cores, não pelo total.' },
        { valor: 100 / 3, porque: 'Supôs que as três cores são igualmente prováveis.' },
        { valor: a, porque: 'Usou a quantidade de bolas como porcentagem.' },
        { valor: (b + c) / (a + b + c) * 100, porque: 'Calculou a probabilidade de NÃO ser dessa cor.' },
        { valor: 100 / (a + b + c), porque: 'Calculou a chance de sortear uma bola específica, não uma bola da cor.' }
      ], (v) => pct(v, 1))
    };
  }),
  m('prob-sem-reposicao', 'mt-probabilidade', 'MT-H28', 2, 'mt-probabilidade', (r) => {
    const a = r.int(3, 8), b = r.int(2, 8), t = a + b;
    const certo = (a / t) * ((a - 1) / (t - 1)) * 100;
    const ctx = r.escolha([['canetas', 'azuis', 'pretas'], ['fichas', 'premiadas', 'comuns'], ['lâmpadas', 'boas', 'queimadas']]);
    return {
      enunciado: `Uma caixa tem ${a} ${ctx[0]} ${ctx[1]} e ${b} ${ctx[2]}. Retiram-se duas, uma após a outra, sem reposição.\n\nA probabilidade de as duas serem ${ctx[1]} é de, aproximadamente,`,
      resolucao: `[[${a} | ${t}]] × [[${a - 1} | ${t - 1}]] = [[${a * (a - 1)} | ${t * (t - 1)}]] ≈ **${pct(certo, 1)}**.`,
      ...montarAlternativas(r, certo, [
        { valor: (a / t) ** 2 * 100, porque: 'Calculou com reposição.' },
        { valor: (a / t) * 100, porque: 'Calculou apenas a primeira retirada.' },
        { valor: (a / t + (a - 1) / (t - 1)) * 50, porque: 'Fez a média das duas probabilidades.' },
        { valor: (1 - (a / t) * ((a - 1) / (t - 1))) * 100, porque: 'Calculou o complementar.' }
      ], (v) => pct(v, 1))
    };
  }),
  m('pisos', 'mt-geometria-plana', 'MT-H12', 1, 'mt-geometria-plana', (r) => {
    const L = r.int(3, 9), C = r.int(3, 9);
    const [lado, nome] = r.escolha([[0.5, '50 cm × 50 cm'], [0.4, '40 cm × 40 cm'], [0.25, '25 cm × 25 cm'], [0.2, '20 cm × 20 cm'], [0.6, '60 cm × 60 cm']]);
    const certo = (L * C) / (lado * lado);
    return {
      enunciado: `Um cômodo retangular de ${L} m por ${C} m será revestido com placas quadradas de ${nome}, sem perdas.\n\nQuantas placas serão necessárias?`,
      resolucao: `Área do cômodo: ${L} × ${C} = ${L * C} m². Área da placa: ${num(lado * lado, 4)} m². Placas: ${L * C} ÷ ${num(lado * lado, 4)} = **${num(certo, 0)}**.`,
      ...montarAlternativas(r, certo, [
        { valor: (L * C) / lado, porque: 'Dividiu pela medida do lado, e não pela área da placa.' },
        { valor: 2 * (L + C) / lado, porque: 'Usou o perímetro do cômodo.' },
        { valor: L * C, porque: 'Considerou placas de 1 m².' },
        { valor: (L * C) * (lado * lado), porque: 'Multiplicou pela área da placa em vez de dividir.' },
        { valor: (L * C) / (lado * lado * 100), porque: 'Errou a conversão de cm² para m².' }
      ], (v) => `${num(v, 2)} placas`)
    };
  }),
  m('circulo', 'mt-geometria-plana', 'MT-H8', 2, 'mt-geometria-plana', (r) => {
    const raio = r.int(2, 15);
    const certo = 3 * raio * raio;
    const ctx = r.escolha(['uma praça circular', 'um canteiro circular', 'uma piscina circular', 'uma tampa circular de reservatório']);
    return {
      enunciado: `Deseja-se cobrir ${ctx} de ${raio} m de raio. Use π = 3.\n\nA área a ser coberta é de`,
      resolucao: `A = π r² = 3 × ${raio}² = 3 × ${raio * raio} = **${num(certo, 0)} m²**.`,
      ...montarAlternativas(r, certo, [
        { valor: 2 * 3 * raio, porque: 'Calculou o comprimento da circunferência (2πr).' },
        { valor: 3 * (2 * raio) ** 2, porque: 'Usou o diâmetro no lugar do raio.' },
        { valor: 3 * raio, porque: 'Esqueceu de elevar o raio ao quadrado.' },
        { valor: raio * raio, porque: 'Esqueceu de multiplicar por π.' }
      ], (v) => `${num(v, 0)} m²`)
    };
  }),
  m('pitagoras', 'mt-semelhanca', 'MT-H8', 2, 'mt-semelhanca', (r) => {
    const base = r.escolha([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]);
    const k = base[2] > 20 ? r.escolha([0.2, 0.5, 1]) : r.escolha([0.5, 1, 2, 3]);
    let [a, b, c] = base.map((v) => v * k);
    if (r() < 0.5) [a, b] = [b, a];
    const ctx = r.escolha([
      [`Uma escada de ${num(c, 1)} m está apoiada numa parede vertical, com o pé a ${num(a, 1)} m da base da parede, em chão plano.`, 'A que altura da parede a escada encosta?'],
      [`Uma rampa de acessibilidade tem ${num(c, 1)} m de comprimento e avança ${num(a, 1)} m na horizontal.`, 'Qual o desnível vencido pela rampa?'],
      [`Um cabo de tirolesa esticado mede ${num(c, 1)} m e liga duas plataformas separadas por ${num(a, 1)} m na horizontal.`, 'Qual a diferença de altura entre as plataformas?']
    ]);
    return {
      enunciado: `${ctx[0]}\n\n${ctx[1]}`,
      resolucao: `Triângulo retângulo com hipotenusa ${num(c, 1)}: x² + ${num(a, 1)}² = ${num(c, 1)}² → x² = ${num(c * c, 2)} − ${num(a * a, 2)} = ${num(b * b, 2)} → **x = ${num(b, 1)} m**.`,
      ...montarAlternativas(r, b, [
        { valor: c - a, porque: 'Subtraiu as medidas em vez de usar o Teorema de Pitágoras.' },
        { valor: Math.sqrt(c * c + a * a), porque: 'Somou os quadrados, tratando a escada como cateto.' },
        { valor: c + a, porque: 'Somou as medidas.' },
        { valor: c * c - a * a, porque: 'Esqueceu de extrair a raiz quadrada.' }
      ], (v) => `${num(v, 2)} m`)
    };
  }),
  m('escala', 'mt-escalas', 'MT-H11', 1, 'mt-escalas', (r) => {
    const esc = r.escolha([50000, 100000, 250000, 500000, 1000000, 2000000]);
    const cm = r.passo(2, 15, 0.5);
    const km = cm * esc / 100000;
    return {
      enunciado: `Em um mapa de escala 1:${num(esc, 0)}, a distância entre ${r.escolha(CIDADES)} e uma cidade vizinha é de ${num(cm, 1)} cm.\n\nA distância real é de`,
      resolucao: `${num(cm, 1)} cm × ${num(esc, 0)} = ${num(cm * esc, 0)} cm = **${num(km, 2)} km** (1 km = 100.000 cm).`,
      ...montarAlternativas(r, km, [
        { valor: km * 10, porque: 'Errou a conversão de centímetros para quilômetros por um fator 10.' },
        { valor: km / 10, porque: 'Errou a conversão por um fator 10 para menos.' },
        { valor: esc / cm / 100000, porque: 'Dividiu a escala pela medida no mapa.' },
        { valor: km * 1000, porque: 'Deu a resposta em metros como se fossem quilômetros.' }
      ], (v) => `${num(v, 2)} km`)
    };
  }),
  m('volume-litros', 'mt-grandezas', 'MT-H12', 1, 'mt-grandezas', (r) => {
    const c = r.passo(0.5, 3, 0.5), l = r.passo(0.5, 2, 0.5), h = r.passo(0.5, 2, 0.5);
    const certo = c * l * h * 1000;
    return {
      enunciado: `Uma caixa-d’água em forma de paralelepípedo tem ${num(c, 1)} m de comprimento, ${num(l, 1)} m de largura e ${num(h, 1)} m de altura.\n\nSua capacidade máxima é de`,
      resolucao: `V = ${num(c, 1)} × ${num(l, 1)} × ${num(h, 1)} = ${num(c * l * h, 3)} m³. Como 1 m³ = 1.000 L: **${num(certo, 0)} litros**.`,
      ...montarAlternativas(r, certo, [
        { valor: c * l * h * 100, porque: 'Usou 1 m³ = 100 L.' },
        { valor: c * l * h, porque: 'Deu a resposta em m³ como se fosse em litros.' },
        { valor: (c + l + h) * 1000, porque: 'Somou as dimensões em vez de multiplicar.' },
        { valor: c * l * 1000, porque: 'Calculou só a área da base.' }
      ], (v) => `${num(v, 0)} litros`)
    };
  }),
  m('pfc', 'mt-combinatoria', 'MT-H2', 1, 'mt-combinatoria', (r) => {
    const a = r.int(2, 6), b = r.int(2, 6), c = r.int(2, 5);
    const ctx = r.escolha([['camisetas', 'calças', 'pares de tênis', 'combinações de roupa'], ['tipos de pão', 'recheios', 'sucos', 'combos de lanche'], ['cores de capa', 'tipos de papel', 'tamanhos', 'modelos de caderno']]);
    const certo = a * b * c;
    return {
      enunciado: `Há ${a} ${ctx[0]}, ${b} ${ctx[1]} e ${c} ${ctx[2]} à disposição. Escolhendo exatamente um de cada, quantas ${ctx[3]} diferentes são possíveis?`,
      resolucao: `Princípio fundamental da contagem: ${a} × ${b} × ${c} = **${certo}**.`,
      ...montarAlternativas(r, certo, [
        { valor: a + b + c, porque: 'Somou as possibilidades em vez de multiplicar.' },
        { valor: a * b + c, porque: 'Multiplicou só parte das escolhas.' },
        { valor: (a + b + c) * 3, porque: 'Multiplicou a soma pelo número de etapas.' },
        { valor: a * b, porque: 'Esqueceu a terceira escolha.' }
      ], (v) => `${num(v, 0)}`)
    };
  }),
  m('pa', 'mt-progressoes', 'MT-H2', 2, 'mt-progressoes', (r) => {
    const a1 = r.int(2, 50), rz = r.int(2, 15), n = r.int(8, 30);
    const certo = a1 + (n - 1) * rz;
    return {
      enunciado: `Um atleta corre ${a1} minutos no primeiro dia de treino e aumenta ${rz} minutos a cada dia seguinte.\n\nQuantos minutos ele correrá no ${n}º dia?`,
      resolucao: `PA com a₁ = ${a1} e r = ${rz}: a_{${n}} = ${a1} + (${n} − 1) × ${rz} = **${certo} min**.`,
      ...montarAlternativas(r, certo, [
        { valor: a1 + n * rz, porque: 'Usou n em vez de (n − 1).' },
        { valor: a1 * n, porque: 'Multiplicou o primeiro termo pelo número de dias.' },
        { valor: (a1 + certo) * n / 2, porque: 'Calculou a soma de todos os dias, não o tempo do último.' },
        { valor: n * rz, porque: 'Esqueceu o primeiro termo.' }
      ], (v) => `${num(v, 0)} min`)
    };
  }),
  m('pg', 'mt-progressoes', 'MT-H2', 2, 'mt-progressoes', (r) => {
    const a1 = r.escolha([1, 2, 3, 5, 10]), q = r.escolha([2, 3]), n = r.int(4, 8);
    const certo = a1 * q ** (n - 1);
    return {
      enunciado: r.escolha([
        `Uma colônia de bactérias tem ${a1} mil indivíduos na 1ª observação e se multiplica por ${q} a cada hora.\n\nQuantos mil indivíduos haverá na ${n}ª observação?`,
        `Uma mensagem foi recebida por ${a1} mil pessoas no 1º dia, e o alcance foi multiplicado por ${q} a cada dia seguinte.\n\nQuantos mil pessoas foram alcançadas no ${n}º dia?`
      ]),
      resolucao: `PG com a₁ = ${a1} e q = ${q}: a_{${n}} = ${a1} × ${q}^{${n - 1}} = **${num(certo, 0)} mil**.`,
      ...montarAlternativas(r, certo, [
        { valor: a1 * q ** n, porque: 'Usou o expoente n em vez de n − 1.' },
        { valor: a1 * q * (n - 1), porque: 'Tratou o crescimento como linear (PA).' },
        { valor: a1 + q * (n - 1), porque: 'Somou a razão em vez de multiplicar.' },
        { valor: (a1 * q) ** (n - 1), porque: 'Elevou o produto a₁ · q ao expoente.' }
      ], (v) => `${num(v, 0)} mil`)
    };
  }),
  m('cilindro', 'mt-geometria-espacial', 'MT-H14', 2, 'mt-geometria-espacial', (r) => {
    const raio = r.passo(0.5, 3, 0.5), h = r.passo(1, 6, 0.5);
    const certo = 3 * raio * raio * h * 1000;
    return {
      enunciado: `${r.escolha(['Um reservatório cilíndrico', 'Uma cisterna cilíndrica', 'Um silo de água cilíndrico', 'Um tanque cilíndrico de piscicultura'])} tem raio da base de ${num(raio, 1)} m e altura de ${num(h, 1)} m. Use π = 3.\n\nSua capacidade, em litros, é`,
      resolucao: `V = π r² h = 3 × ${num(raio * raio, 2)} × ${num(h, 1)} = ${num(3 * raio * raio * h, 3)} m³ = **${num(certo, 0)} L**.`,
      ...montarAlternativas(r, certo, [
        { valor: 3 * 2 * raio * h * 1000, porque: 'Usou o diâmetro sem elevar ao quadrado (2πr · h).' },
        { valor: 3 * (2 * raio) ** 2 * h * 1000, porque: 'Usou o diâmetro no lugar do raio.' },
        { valor: 3 * raio * raio * h, porque: 'Deu a resposta em m³ como se fosse em litros.' },
        { valor: 3 * raio * raio * h * 1000 / 3, porque: 'Usou a fórmula do cone (dividiu por 3).' }
      ], (v) => `${num(v, 0)} L`)
    };
  }),
  m('consumo', 'mt-grandezas', 'MT-H16', 1, 'mt-razao-proporcao', (r) => {
    const kml = r.passo(8, 16, 0.5), dist = r.passo(120, 900, 20), preco = r.passo(4.8, 7.2, 0.1);
    const litros = dist / kml;
    const certo = litros * preco;
    return {
      enunciado: `Um carro faz ${num(kml, 1)} km por litro. Numa viagem de ${dist} km, com combustível a ${real(preco)} o litro, quanto se gasta com combustível?`,
      resolucao: `Litros: ${dist} ÷ ${num(kml, 1)} = ${num(litros, 2)} L. Custo: ${num(litros, 2)} × ${num(preco, 2)} = **${real(certo)}**.`,
      ...montarAlternativas(r, certo, [
        { valor: dist * preco, porque: 'Multiplicou a distância pelo preço, sem considerar o consumo.' },
        { valor: kml * preco, porque: 'Multiplicou o consumo pelo preço.' },
        { valor: litros, porque: 'Calculou os litros, não o custo.' },
        { valor: dist / preco * kml / 10, porque: 'Combinou as grandezas na ordem errada.' }
      ], real)
    };
  })
];
