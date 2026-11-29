// Modelos paramétricos de Física, Química e Biologia. Contas simples, contexto do cotidiano, como o Enem cobra.
import { montarAlternativas, num, real, pct, NOMES } from './base.js';

const fi = (id, topico, habilidade, dificuldade, aula, gerar) => ({ id: `g-fi-${id}`, area: 'natureza', disciplina: 'fisica', topico, habilidade, dificuldade, aula, gerar });
const qu = (id, topico, habilidade, dificuldade, aula, gerar) => ({ id: `g-qu-${id}`, area: 'natureza', disciplina: 'quimica', topico, habilidade, dificuldade, aula, gerar });
const bi = (id, topico, habilidade, dificuldade, aula, gerar) => ({ id: `g-bi-${id}`, area: 'natureza', disciplina: 'biologia', topico, habilidade, dificuldade, aula, gerar });

const fisica = [
  fi('velocidade-media', 'fi-cinematica', 'CN-H20', 1, 'fi-cinematica', (r) => {
    const min = r.escolha([12, 15, 20, 24, 30, 36, 40, 45, 48, 50]);
    const v = r.passo(18, 90, 6);
    const km = v * min / 60;
    const ctx = r.escolha(['Um ônibus percorreu', 'Uma ciclista percorreu', 'Um trem urbano percorreu', 'Um entregador de moto percorreu']);
    return {
      enunciado: `${ctx} ${num(km, 1)} km em ${min} minutos, segundo o registro de um aplicativo.\n\nA velocidade média nesse trecho foi de`,
      resolucao: `${min} min = ${num(min / 60, 3)} h. v_{m} = Δs ÷ Δt = ${num(km, 1)} ÷ ${num(min / 60, 3)} = **${num(v, 1)} km/h**.`,
      ...montarAlternativas(r, v, [
        { valor: km / min, porque: 'Dividiu quilômetros por minutos e chamou de km/h.' },
        { valor: km / (min / 100), porque: 'Converteu minutos em horas dividindo por 100.' },
        { valor: km, porque: 'Supôs que o trajeto levou 1 hora.' },
        { valor: km * min / 60, porque: 'Multiplicou distância pelo tempo em vez de dividir.' }
      ], (x) => `${num(x, 1)} km/h`)
    };
  }),
  fi('muv', 'fi-cinematica', 'CN-H20', 2, 'fi-cinematica', (r) => {
    const v0 = r.escolha([0, 0, 2, 4, 5, 10]), a = r.escolha([0.5, 1, 1.5, 2, 2.5, 3, 4]), t = r.int(3, 12);
    const v = v0 + a * t;
    return {
      enunciado: `Um carro ${v0 ? `a ${v0} m/s` : 'parado'} passa a acelerar uniformemente a ${num(a, 1)} m/s² em uma pista reta.\n\nApós ${t} s, sua velocidade será de`,
      resolucao: `MUV: v = v_{0} + a·t = ${v0} + ${num(a, 1)} × ${t} = **${num(v, 1)} m/s**.`,
      ...montarAlternativas(r, v, [
        { valor: a * t, porque: v0 ? 'Esqueceu a velocidade inicial.' : 'Valor da variação de velocidade somado duas vezes.' },
        { valor: v0 + a * t * t / 2, porque: 'Usou a expressão da posição (at²/2), não a da velocidade.' },
        { valor: v0 + a + t, porque: 'Somou a aceleração e o tempo em vez de multiplicar.' },
        { valor: (v0 + a * t) * 3.6, porque: 'Converteu para km/h sem que isso fosse pedido.' },
        { valor: (v0 + v) / 2, porque: 'Calculou a velocidade média do intervalo, não a velocidade final.' },
        { valor: v0 * t + a, porque: 'Multiplicou a velocidade inicial pelo tempo e somou a aceleração.' }
      ], (x) => `${num(x, 1)} m/s`)
    };
  }),
  fi('frenagem', 'fi-cinematica', 'CN-H20', 2, 'fi-cinematica', (r) => {
    const v = r.passo(8, 30, 2), a = r.int(4, 10);
    const d = v * v / (2 * a);
    return {
      enunciado: `Um veículo a ${v} m/s (${num(v * 3.6, 0)} km/h) freia com desaceleração constante de ${a} m/s² até parar.\n\nQual a distância percorrida durante a frenagem?`,
      resolucao: `Torricelli com v final zero: 0 = v_{0}² − 2aΔs → Δs = [[v_{0}^{2} | 2a]] = [[${v * v} | ${2 * a}]] = **${num(d, 2)} m**.`,
      ...montarAlternativas(r, d, [
        { valor: v / a, porque: 'Esse é o tempo de frenagem (em s), não a distância.' },
        { valor: v * v / a, porque: 'Esqueceu o fator 2 da equação de Torricelli.' },
        { valor: v * 3.6 * v * 3.6 / (2 * a), porque: 'Usou a velocidade em km/h numa fórmula em unidades do SI.' },
        { valor: v / (2 * a), porque: 'Esqueceu de elevar a velocidade ao quadrado.' }
      ], (x) => `${num(x, 2)} m`)
    };
  }),
  fi('newton-atrito', 'fi-dinamica', 'CN-H20', 2, 'fi-dinamica', (r) => {
    const m = r.escolha([2, 4, 5, 8, 10, 20, 25, 40, 50]), mu = r.escolha([0.1, 0.2, 0.25, 0.3, 0.4]);
    const atr = mu * m * 10;
    const F = atr + m * r.escolha([0.5, 1, 1.5, 2, 3]);
    const a = (F - atr) / m;
    return {
      enunciado: `Uma caixa de ${m} kg é puxada sobre um piso horizontal por uma força horizontal de ${num(F, 1)} N. O coeficiente de atrito cinético entre caixa e piso é ${num(mu, 2)}. Use g = 10 m/s².\n\nA aceleração da caixa é de`,
      resolucao: `Atrito: F_{at} = μ·m·g = ${num(mu, 2)} × ${m} × 10 = ${num(atr, 1)} N. Resultante: ${num(F, 1)} − ${num(atr, 1)} = ${num(F - atr, 1)} N. a = F_{R} ÷ m = **${num(a, 2)} m/s²**.`,
      ...montarAlternativas(r, a, [
        { valor: F / m, porque: 'Ignorou o atrito.' },
        { valor: (F + atr) / m, porque: 'Somou o atrito à força, mas ele se opõe ao movimento.' },
        { valor: F - atr, porque: 'Calculou a força resultante, não a aceleração.' },
        { valor: (F - mu * m) / m, porque: 'Esqueceu de multiplicar por g no cálculo da normal.' }
      ], (x) => `${num(x, 2)} m/s²`)
    };
  }),
  fi('energia-cinetica', 'fi-energia', 'CN-H23', 1, 'fi-energia', (r) => {
    const m = r.escolha([50, 60, 70, 80, 90, 500, 800, 1000, 1200, 1500]), v = r.escolha([3, 4, 5, 6, 8, 10, 12, 15, 25]);
    const E = m * v * v / 2;
    const ctx = m < 100 ? r.escolha(['um corredor', 'uma ciclista com a bicicleta', 'um patinador']) : r.escolha(['um carro', 'uma caminhonete', 'um barco pequeno']);
    return {
      enunciado: `Estime a energia cinética de ${ctx} de massa total ${m} kg movendo-se a ${v} m/s.`,
      resolucao: `E_{c} = [[m·v^{2} | 2]] = [[${m} × ${v * v} | 2]] = **${num(E, 0)} J**.`,
      ...montarAlternativas(r, E, [
        { valor: m * v, porque: 'Calculou a quantidade de movimento (m·v).' },
        { valor: m * v * v, porque: 'Esqueceu de dividir por 2.' },
        { valor: m * v / 2, porque: 'Esqueceu de elevar a velocidade ao quadrado.' },
        { valor: m * 10 * v, porque: 'Confundiu com energia potencial (m·g·h), usando v como altura.' },
        { valor: m * (v * 3.6) ** 2 / 2, porque: 'Converteu a velocidade para km/h antes de usar a fórmula do SI.' }
      ], (x) => `${num(x, 0)} J`)
    };
  }),
  fi('queda', 'fi-energia', 'CN-H23', 2, 'fi-energia', (r) => {
    const [h, v] = r.escolha([[5, 10], [20, 20], [45, 30], [80, 40], [1.8, 6], [3.2, 8], [7.2, 12], [12.8, 16]]);
    const ctx = r.escolha(['Um vaso cai da sacada', 'Uma fruta se solta do galho', 'Uma pedra é abandonada do alto de uma ponte', 'Uma bola escapa da mão de um operário numa obra']);
    return {
      enunciado: `${ctx}, a ${num(h, 1)} m do chão, partindo do repouso. Despreze a resistência do ar e use g = 10 m/s².\n\nCom que velocidade o objeto chega ao chão?`,
      resolucao: `Conservação da energia: m·g·h = [[m·v^{2} | 2]] → v = √{2gh} = √{2 × 10 × ${num(h, 1)}} = √{${num(20 * h, 0)}} = **${v} m/s**.`,
      ...montarAlternativas(r, v, [
        { valor: 2 * 10 * h, porque: 'Esqueceu de extrair a raiz quadrada.' },
        { valor: Math.sqrt(10 * h), porque: 'Esqueceu o fator 2 em v² = 2gh.' },
        { valor: 10 * h, porque: 'Multiplicou g pela altura.' },
        { valor: h / 10, porque: 'Dividiu a altura pela gravidade.' }
      ], (x) => `${num(x, 1)} m/s`)
    };
  }),
  fi('consumo-kwh', 'fi-eletrodinamica', 'CN-H21', 1, 'fi-eletrodinamica', (r) => {
    const [ap, pot] = r.escolha([['um chuveiro elétrico', r.escolha([4400, 5500, 6800, 7500])], ['um ar-condicionado', r.escolha([900, 1200, 1500])], ['um ferro de passar', 1000], ['uma geladeira (média ligada)', 150], ['um computador', 300], ['um forno elétrico', 2000]]);
    const h = ap.includes('chuveiro') ? r.escolha([0.25, 0.5, 1]) : r.escolha([1, 2, 4, 6, 8]);
    const dias = 30, tarifa = r.passo(0.6, 1.1, 0.05);
    const kwh = pot / 1000 * h * dias;
    const custo = kwh * tarifa;
    return {
      enunciado: `Em uma casa, ${ap} de ${num(pot, 0)} W funciona ${num(h, 2)} h por dia. A tarifa é de ${real(tarifa)} por kWh.\n\nO custo mensal (30 dias) desse aparelho é de, aproximadamente,`,
      resolucao: `E = P·Δt = ${num(pot / 1000, 3)} kW × ${num(h, 2)} h × 30 = ${num(kwh, 2)} kWh. Custo: ${num(kwh, 2)} × ${num(tarifa, 2)} = **${real(custo)}**.`,
      ...montarAlternativas(r, custo, [
        { valor: pot * h * dias * tarifa, porque: 'Usou watts no lugar de quilowatts (fator 1.000).' },
        { valor: pot / 1000 * h * tarifa, porque: 'Calculou o custo de um único dia.' },
        { valor: kwh, porque: 'Deu a energia em kWh como se fosse o valor em reais.' },
        { valor: pot / 1000 * dias * tarifa, porque: 'Esqueceu as horas de uso por dia.' },
        { valor: kwh / tarifa, porque: 'Dividiu a energia pela tarifa em vez de multiplicar.' },
        { valor: pot / 1000 * h * 7 * tarifa, porque: 'Calculou o custo de uma semana, não de um mês.' }
      ], real)
    };
  }),
  fi('corrente', 'fi-eletrodinamica', 'CN-H21', 1, 'fi-eletrodinamica', (r) => {
    const U = r.escolha([110, 127, 220]), i = r.escolha([2, 4, 5, 8, 10, 20, 25, 30]);
    const P = U * i;
    const ap = r.escolha(['um aquecedor', 'uma torneira elétrica', 'um secador de cabelo', 'uma cafeteira']);
    return {
      enunciado: `A placa de ${ap} indica ${num(P, 0)} W em ${U} V.\n\nQual a corrente elétrica quando ele funciona normalmente?`,
      resolucao: `P = U·i → i = P ÷ U = ${num(P, 0)} ÷ ${U} = **${num(i, 1)} A**.`,
      ...montarAlternativas(r, i, [
        { valor: P * U, porque: 'Multiplicou potência por tensão.' },
        { valor: U / P, porque: 'Inverteu a divisão.' },
        { valor: U * U / P, porque: 'Calculou a resistência (U²/P), não a corrente.' },
        { valor: P / 220 * (U === 220 ? 2 : 1), porque: 'Usou uma tensão diferente da indicada na placa.' }
      ], (x) => `${num(x, 2)} A`)
    };
  }),
  fi('resistores', 'fi-eletrodinamica', 'CN-H5', 2, 'fi-eletrodinamica', (r) => {
    const R1 = r.escolha([2, 3, 4, 6, 10, 12, 20]), R2 = r.escolha([2, 3, 4, 6, 10, 12, 20, 30]);
    const serie = r() < 0.5;
    const eq = serie ? R1 + R2 : (R1 * R2) / (R1 + R2);
    return {
      enunciado: `Dois resistores, de ${R1} Ω e ${R2} Ω, são ligados em ${serie ? 'série' : 'paralelo'}.\n\nA resistência equivalente da associação é`,
      resolucao: serie ? `Em série as resistências se somam: ${R1} + ${R2} = **${num(eq, 2)} Ω**.` : `Em paralelo: R_{eq} = [[R_{1}·R_{2} | R_{1} + R_{2}]] = [[${R1 * R2} | ${R1 + R2}]] = **${num(eq, 2)} Ω** (menor que a menor delas).`,
      ...montarAlternativas(r, eq, [
        { valor: serie ? (R1 * R2) / (R1 + R2) : R1 + R2, porque: `Usou a regra da associação em ${serie ? 'paralelo' : 'série'}.` },
        { valor: (R1 + R2) / 2, porque: 'Fez a média das resistências.' },
        { valor: R1 * R2, porque: 'Multiplicou as resistências.' },
        { valor: 1 / R1 + 1 / R2, porque: 'Somou os inversos e esqueceu de inverter o resultado.' }
      ], (x) => `${num(x, 2)} Ω`)
    };
  }),
  fi('ohm', 'fi-eletrodinamica', 'CN-H5', 1, 'fi-eletrodinamica', (r) => {
    const R = r.escolha([5, 10, 20, 22, 40, 50, 100]), i = r.escolha([0.2, 0.5, 1, 1.5, 2, 3]);
    const U = R * i;
    return {
      enunciado: `Um resistor ôhmico de ${R} Ω é percorrido por uma corrente de ${num(i, 1)} A.\n\nA tensão entre seus terminais é de`,
      resolucao: `1ª lei de Ohm: U = R·i = ${R} × ${num(i, 1)} = **${num(U, 1)} V**.`,
      ...montarAlternativas(r, U, [
        { valor: R / i, porque: 'Dividiu a resistência pela corrente.' },
        { valor: i / R, porque: 'Dividiu a corrente pela resistência.' },
        { valor: R * i * i, porque: 'Calculou a potência dissipada (R·i²).' },
        { valor: R + i, porque: 'Somou as grandezas.' },
        { valor: R * i * 10, porque: 'Errou uma casa decimal na multiplicação.' }
      ], (x) => `${num(x, 2)} V`)
    };
  }),
  fi('onda', 'fi-ondulatoria', 'CN-H1', 1, 'fi-ondulatoria', (r) => {
    const tipo = r.escolha(['som', 'radio', 'corda']);
    if (tipo === 'radio') {
      const f = r.passo(88, 108, 0.5);
      const lam = 3e8 / (f * 1e6);
      return {
        enunciado: `Uma rádio FM transmite em ${num(f, 1)} MHz. Ondas de rádio viajam a 3 × 10⁸ m/s.\n\nO comprimento de onda dessa transmissão é de, aproximadamente,`,
        resolucao: `v = λ·f → λ = v ÷ f = 3 × 10⁸ ÷ (${num(f, 1)} × 10⁶) ≈ **${num(lam, 2)} m**.`,
        ...montarAlternativas(r, lam, [
          { valor: lam * 1000, porque: 'Errou a conversão de MHz (10⁶ Hz) por um fator 1.000.' },
          { valor: f / 3, porque: 'Dividiu a frequência pela velocidade (sem as potências de 10).' },
          { valor: lam / 1000, porque: 'Errou a conversão de MHz por um fator 1.000 para menos.' },
          { valor: 3e8 * f / 1e14, porque: 'Multiplicou velocidade e frequência.' }
        ], (x) => `${num(x, 3)} m`)
      };
    }
    const v = tipo === 'som' ? 340 : r.escolha([20, 40, 60, 80]);
    const f = tipo === 'som' ? r.escolha([85, 170, 340, 680, 1360, 1700]) : r.escolha([2, 4, 5, 10, 20]);
    const lam = v / f;
    return {
      enunciado: tipo === 'som'
        ? `Um alto-falante emite uma nota de ${f} Hz no ar, onde o som se propaga a 340 m/s.\n\nO comprimento de onda dessa nota é de`
        : `Uma onda se propaga numa corda esticada a ${v} m/s, gerada por um vibrador de ${f} Hz.\n\nQual o comprimento de onda?`,
      resolucao: `λ = v ÷ f = ${v} ÷ ${f} = **${num(lam, 3)} m**.`,
      ...montarAlternativas(r, lam, [
        { valor: v * f, porque: 'Multiplicou velocidade e frequência.' },
        { valor: f / v, porque: 'Inverteu a divisão.' },
        { valor: v / f / 2, porque: 'Dividiu por 2 sem motivo (confundiu com meia onda).' },
        { valor: 2 * v / f, porque: 'Dobrou o comprimento de onda.' }
      ], (x) => `${num(x, 3)} m`)
    };
  }),
  fi('calor', 'fi-termologia', 'CN-H21', 1, 'fi-termologia', (r) => {
    const m = r.escolha([200, 250, 500, 1000, 1500, 2000]), ti = r.escolha([15, 20, 22, 25]), tf = r.escolha([40, 50, 60, 80, 100]);
    const Q = m * 1 * (tf - ti);
    return {
      enunciado: `Para preparar um chá, ${r.escolha(NOMES)} aquece ${m} g de água de ${ti} °C até ${tf} °C. O calor específico da água é 1 cal/(g·°C).\n\nQual a quantidade de calor absorvida pela água?`,
      resolucao: `Q = m·c·Δθ = ${m} × 1 × (${tf} − ${ti}) = **${num(Q, 0)} cal** (${num(Q / 1000, 1)} kcal).`,
      ...montarAlternativas(r, Q, [
        { valor: m * tf, porque: 'Usou a temperatura final no lugar da variação.' },
        { valor: m * (tf + ti), porque: 'Somou as temperaturas em vez de subtrair.' },
        { valor: Q / 1000, porque: 'Deu o valor em kcal como se fosse cal.' },
        { valor: (tf - ti) / m, porque: 'Dividiu a variação de temperatura pela massa.' }
      ], (x) => `${num(x, 1)} cal`)
    };
  }),
  fi('pressao', 'fi-hidrostatica', 'CN-H21', 2, 'fi-hidrostatica', (r) => {
    const h = r.int(2, 60);
    const p = 1e5 + 1000 * 10 * h;
    return {
      enunciado: `Um mergulhador desce a ${h} m de profundidade no mar. Use densidade da água = 1.000 kg/m³, g = 10 m/s² e pressão atmosférica = 1 × 10⁵ Pa.\n\nA pressão total sobre ele é de`,
      resolucao: `p = p_{atm} + d·g·h = 10⁵ + 1.000 × 10 × ${h} = 10⁵ + ${num(1e4 * h, 0)} = **${num(p / 1e5, 1)} × 10⁵ Pa** (${num(p / 1e5, 1)} atm).`,
      ...montarAlternativas(r, p / 1e5, [
        { valor: 1e4 * h / 1e5, porque: 'Calculou só a pressão da água, sem a atmosférica.' },
        { valor: 1 + h, porque: 'Somou 1 atm por metro de profundidade (o correto é 1 atm a cada 10 m).' },
        { valor: (1e5 + 1000 * h) / 1e5, porque: 'Esqueceu a gravidade no termo d·g·h.' },
        { valor: 1 + h / 5, porque: 'Usou 1 atm a cada 5 m de profundidade.' },
        { valor: 1 + h / 100, porque: 'Errou a potência de 10 no termo hidrostático.' }
      ], (x) => `${num(x, 2)} × 10⁵ Pa`)
    };
  }),
  fi('flutuacao', 'fi-hidrostatica', 'CN-H21', 2, 'fi-hidrostatica', (r) => {
    const [obj, min, max] = r.escolha([['um bloco de madeira', 400, 900], ['uma tábua de pinho', 450, 600], ['uma boia de espuma', 50, 250], ['um pedaço de cortiça', 150, 300], ['uma garrafa plástica fechada, parcialmente cheia', 300, 800]]);
    const d = r.passo(min, max, 25);
    const liq = r.escolha([['água doce', 1000], ['água do mar', 1025]]);
    const f = d / liq[1] * 100;
    return {
      enunciado: `${obj[0].toUpperCase() + obj.slice(1)}, com densidade ${d} kg/m³, flutua em equilíbrio na ${liq[0]} (densidade ${num(liq[1], 0)} kg/m³).\n\nQue fração do volume do objeto fica submersa?`,
      resolucao: `No equilíbrio, empuxo = peso: d_{líq}·V_{sub}·g = d_{obj}·V·g → [[V_{sub} | V]] = [[d_{obj} | d_{líq}]] = [[${d} | ${liq[1]}]] ≈ **${pct(f, 1)}**.`,
      ...montarAlternativas(r, f, [
        { valor: 100 - f, porque: 'Calculou a parte que fica fora do líquido.' },
        { valor: liq[1] / d * 100, porque: 'Inverteu a razão das densidades.' },
        { valor: 50, porque: 'Supôs que objetos flutuantes ficam sempre com metade submersa.' },
        { valor: (liq[1] - d) / d * 100, porque: 'Usou a diferença de densidades.' },
        { valor: (liq[1] - d) / liq[1] * 50, porque: 'Dividiu a fração emersa por 2 sem justificativa.' }
      ], (x) => pct(x, 1))
    };
  }),
  fi('rendimento', 'fi-energia', 'CN-H23', 2, 'fi-energia', (r) => {
    const [maq, util] = r.escolha([['um motor elétrico', 'mecânica'], ['uma lâmpada', 'luminosa'], ['um painel solar', 'elétrica'], ['uma usina térmica', 'elétrica']]);
    const total = r.passo(200, 2000, 100), rend = r.escolha([10, 15, 20, 25, 30, 35, 40, 60, 75, 80, 90]);
    const u = total * rend / 100;
    return {
      enunciado: `${maq[0].toUpperCase() + maq.slice(1)} recebe ${num(total, 0)} J de energia e entrega ${num(u, 0)} J de energia ${util}; o restante é dissipado, principalmente como calor.\n\nO rendimento desse sistema é de`,
      resolucao: `η = [[E_{útil} | E_{total}]] = [[${num(u, 0)} | ${num(total, 0)}]] = **${pct(rend, 0)}**.`,
      ...montarAlternativas(r, rend, [
        { valor: 100 - rend, porque: 'Calculou a porcentagem dissipada.' },
        { valor: total / u * 100, porque: 'Inverteu a razão.' },
        { valor: (total - u) / u * 100, porque: 'Dividiu a energia perdida pela útil.' },
        { valor: u / 100, porque: 'Dividiu a energia útil por 100.' }
      ], (x) => pct(x, 1))
    };
  })
];

const quimica = [
  qu('mols', 'qu-estequiometria', 'CN-H24', 1, 'qu-estequiometria', (r) => {
    const [subst, form, M] = r.escolha([['água', 'H₂O', 18], ['gás carbônico', 'CO₂', 44], ['cloreto de sódio', 'NaCl', 58.5], ['glicose', 'C₆H₁₂O₆', 180], ['carbonato de cálcio', 'CaCO₃', 100], ['amônia', 'NH₃', 17], ['etanol', 'C₂H₆O', 46]]);
    const n = r.escolha([0.1, 0.2, 0.25, 0.5, 1, 1.5, 2, 3, 4, 5]);
    const m = n * M;
    return {
      enunciado: `Uma amostra de ${subst} (${form}, massa molar ${num(M, 1)} g/mol) tem ${num(m, 2)} g.\n\nQuantos mols há nessa amostra?`,
      resolucao: `n = m ÷ M = ${num(m, 2)} ÷ ${num(M, 1)} = **${num(n, 2)} mol**.`,
      ...montarAlternativas(r, n, [
        { valor: m * M, porque: 'Multiplicou massa e massa molar.' },
        { valor: M / m, porque: 'Inverteu a divisão.' },
        { valor: n * 6.02, porque: 'Multiplicou pelo número de Avogadro sem a potência de 10 — e não era isso que se pedia.' },
        { valor: m / 6.02, porque: 'Dividiu pela constante de Avogadro em vez da massa molar.' },
        { valor: m / M / 1000, porque: 'Converteu para quilomol sem necessidade.' }
      ], (x) => `${num(x, 2)} mol`)
    };
  }),
  qu('concentracao', 'qu-solucoes', 'CN-H24', 1, 'qu-solucoes', (r) => {
    const ctx = r.escolha([['soro caseiro', 'açúcar'], ['uma limonada', 'açúcar'], ['uma salmoura para conservas', 'sal'], ['uma solução para hidroponia', 'fertilizante']]);
    const V = r.escolha([0.25, 0.5, 1, 2, 2.5, 4, 5]), C = r.escolha([5, 8, 10, 20, 25, 40, 50, 60]);
    const m = C * V;
    return {
      enunciado: `Para preparar ${ctx[0]}, dissolvem-se ${num(m, 1)} g de ${ctx[1]} em água até completar ${num(V * 1000, 0)} mL de solução.\n\nA concentração comum dessa solução é de`,
      resolucao: `${num(V * 1000, 0)} mL = ${num(V, 2)} L. C = m ÷ V = ${num(m, 1)} ÷ ${num(V, 2)} = **${num(C, 1)} g/L**.`,
      ...montarAlternativas(r, C, [
        { valor: m / (V * 1000), porque: 'Dividiu pelo volume em mL e chamou de g/L.' },
        { valor: m * V, porque: 'Multiplicou massa e volume.' },
        { valor: V / m, porque: 'Inverteu a divisão.' },
        { valor: m, porque: 'Deu a massa de soluto como concentração.' },
        { valor: m / V / 10, porque: 'Errou uma casa decimal ao converter mL em L.' }
      ], (x) => `${num(x, 2)} g/L`)
    };
  }),
  qu('diluicao', 'qu-solucoes', 'CN-H25', 2, 'qu-solucoes', (r) => {
    const C1 = r.escolha([2, 4, 5, 6, 8, 10, 12]), V1 = r.escolha([50, 100, 200, 250, 500]);
    const fator = r.escolha([2, 4, 5, 10]);
    const V2 = V1 * fator, C2 = C1 / fator;
    const ctx = r.escolha(['um desinfetante concentrado', 'um suco concentrado', 'uma solução de laboratório', 'um adubo líquido']);
    return {
      enunciado: `${V1} mL de ${ctx}, com concentração ${C1} mol/L, são diluídos com água até ${num(V2, 0)} mL.\n\nA concentração da solução final é de`,
      resolucao: `Na diluição o soluto não muda: C_{1}V_{1} = C_{2}V_{2} → C_{2} = [[${C1} × ${V1} | ${num(V2, 0)}]] = **${num(C2, 3)} mol/L**.`,
      ...montarAlternativas(r, C2, [
        { valor: C1 * fator, porque: 'Multiplicou em vez de dividir: diluir diminui a concentração.' },
        { valor: C1 * V1 / (V2 + V1), porque: 'Somou o volume inicial ao final, mas o volume final já inclui tudo.' },
        { valor: C1 - C1 / fator, porque: 'Subtraiu a concentração final da inicial.' },
        { valor: C1, porque: 'Supôs que a concentração não muda.' },
        { valor: C1 * V1 / 1000, porque: 'Calculou a quantidade de soluto (em mol), não a concentração final.' }
      ], (x) => `${num(x, 3)} mol/L`)
    };
  }),
  qu('estequiometria', 'qu-estequiometria', 'CN-H25', 2, 'qu-estequiometria', (r) => {
    const [eq, a, b, Ma, Mb, ka, kb, ctx] = r.escolha([
      ['CaCO₃ → CaO + CO₂', 'CaCO₃', 'CaO', 100, 56, 1, 1, 'Na produção de cal virgem, o calcário (CaCO₃) é aquecido'],
      ['CH₄ + 2 O₂ → CO₂ + 2 H₂O', 'CH₄', 'CO₂', 16, 44, 1, 1, 'Ocorre a queima completa do gás natural (metano)'],
      ['C₂H₆O + 3 O₂ → 2 CO₂ + 3 H₂O', 'etanol', 'CO₂', 46, 44, 1, 2, 'O etanol sofre combustão completa'],
      ['2 H₂ + O₂ → 2 H₂O', 'H₂', 'H₂O', 2, 18, 2, 2, 'Em uma célula a combustível, o hidrogênio reage com oxigênio'],
      ['Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂', 'Fe₂O₃', 'Fe', 160, 56, 1, 2, 'Num alto-forno, o minério de ferro é reduzido']
    ]);
    const mA = r.escolha([10, 20, 32, 50, 64, 80, 92, 100, 160, 200, 320, 460, 500]);
    const certo = mA / Ma / ka * kb * Mb;
    return {
      enunciado: `${ctx}, segundo a equação ${eq}. Massas molares: ${a} = ${Ma} g/mol; ${b} = ${Mb} g/mol.\n\nA partir de ${mA} kg de ${a}, com rendimento total, obtêm-se quantos kg de ${b}?`,
      resolucao: `Proporção em mols ${ka} : ${kb}. Em massa: ${ka} × ${Ma} kg de ${a} → ${kb} × ${Mb} kg de ${b}. Logo, ${mA} kg → ${mA} × [[${kb * Mb} | ${ka * Ma}]] = **${num(certo, 2)} kg**.`,
      ...montarAlternativas(r, certo, [
        { valor: mA / Ma * Mb, porque: ka === kb ? 'Inverteu a relação entre as massas molares.' : 'Ignorou os coeficientes da equação.' },
        { valor: mA * Ma / Mb, porque: 'Inverteu a razão entre as massas molares.' },
        { valor: mA, porque: 'Supôs conservação da massa entre um reagente e um único produto.' },
        { valor: mA * kb / ka, porque: 'Usou só a proporção em mols, sem converter para massa.' },
        { valor: mA / Ma * kb / ka, porque: 'Parou na quantidade de matéria (kmol) do produto, sem multiplicar pela massa molar.' },
        { valor: mA / Ma, porque: 'Calculou a quantidade de matéria (kmol) do reagente.' }
      ], (x) => `${num(x, 2)} kg`)
    };
  }),
  qu('ph', 'qu-equilibrio', 'CN-H24', 2, 'qu-equilibrio', (r) => {
    const n = r.int(1, 13);
    const ctx = r.escolha(['uma amostra de água de chuva', 'um produto de limpeza', 'uma amostra de solo diluída em água', 'um efluente industrial']);
    const certo = n;
    return {
      enunciado: `Em ${ctx}, a concentração de íons H⁺ medida a 25 °C foi de 1 × 10^{−${n}} mol/L.\n\nO pH e o caráter da amostra são`,
      resolucao: `pH = −log[H⁺] = −log(10^{−${n}}) = **${n}**. A 25 °C, pH ${n < 7 ? '< 7 → ácido' : n > 7 ? '> 7 → básico' : '= 7 → neutro'}.`,
      ...montarAlternativas(r, certo, [
        { valor: 14 - n, porque: 'Calculou o pOH, não o pH.' },
        { valor: n + 1, porque: 'Errou o expoente ao aplicar o logaritmo.' },
        { valor: n - 1, porque: 'Errou o expoente ao aplicar o logaritmo.' },
        { valor: 7, porque: 'Supôs neutralidade sem calcular.' }
      ], (x) => `pH ${num(x, 0)} (${x < 7 ? 'ácido' : x > 7 ? 'básico' : 'neutro'})`)
    };
  }),
  qu('meia-vida', 'qu-radioatividade', 'CN-H24', 2, 'qu-radioatividade', (r) => {
    const [iso, mv, un] = r.escolha([['iodo-131', 8, 'dias'], ['tecnécio-99m', 6, 'horas'], ['fósforo-32', 14, 'dias'], ['césio-137', 30, 'anos'], ['cobalto-60', 5, 'anos']]);
    const k = r.int(2, 5), m0 = r.escolha([16, 32, 40, 64, 80, 100, 128, 160, 200, 320]);
    const certo = m0 / 2 ** k;
    return {
      enunciado: `O ${iso} tem meia-vida de ${mv} ${un}. Uma amostra começa com ${m0} mg desse isótopo.\n\nQuanto restará após ${mv * k} ${un}?`,
      resolucao: `${mv * k} ÷ ${mv} = ${k} meias-vidas. m = [[m_{0} | 2^{${k}}]] = [[${m0} | ${2 ** k}]] = **${num(certo, 3)} mg**.`,
      ...montarAlternativas(r, certo, [
        { valor: m0 / (2 * k), porque: 'Dividiu por 2·k em vez de 2^k.' },
        { valor: m0 - m0 / 2 ** k, porque: 'Calculou quanto decaiu, não quanto resta.' },
        { valor: m0 / 2 ** (k + 1), porque: 'Contou uma meia-vida a mais.' },
        { valor: m0 / 2 ** (k - 1), porque: 'Contou uma meia-vida a menos.' },
        { valor: m0 / k, porque: 'Dividiu pelo número de meias-vidas.' },
        { valor: m0 * (1 - 0.5 / k), porque: 'Tratou o decaimento como linear.' }
      ], (x) => `${num(x, 3)} mg`)
    };
  }),
  qu('molaridade', 'qu-solucoes', 'CN-H24', 2, 'qu-solucoes', (r) => {
    const [s, M] = r.escolha([['NaCl', 58.5], ['NaOH', 40], ['glicose (C₆H₁₂O₆)', 180], ['KCl', 74.5], ['sacarose (C₁₂H₂₂O₁₁)', 342]]);
    const c = r.escolha([0.1, 0.2, 0.25, 0.5, 1, 2]), V = r.escolha([0.2, 0.25, 0.5, 1, 2]);
    const m = c * V * M;
    return {
      enunciado: `Um técnico dissolve ${num(m, 2)} g de ${s} (massa molar ${num(M, 1)} g/mol) em água suficiente para ${num(V * 1000, 0)} mL de solução.\n\nA concentração em quantidade de matéria é de`,
      resolucao: `n = ${num(m, 2)} ÷ ${num(M, 1)} = ${num(c * V, 3)} mol. M = n ÷ V = ${num(c * V, 3)} ÷ ${num(V, 2)} = **${num(c, 3)} mol/L**.`,
      ...montarAlternativas(r, c, [
        { valor: m / V, porque: 'Calculou a concentração em g/L.' },
        { valor: c * V, porque: 'Calculou o número de mols, sem dividir pelo volume.' },
        { valor: m / M / (V * 1000), porque: 'Dividiu pelo volume em mL.' },
        { valor: c / V, porque: 'Dividiu pelo volume duas vezes.' },
        { valor: c * M, porque: 'Multiplicou a concentração pela massa molar (isso dá g/L).' }
      ], (x) => `${num(x, 3)} mol/L`)
    };
  }),
  qu('pureza', 'qu-estequiometria', 'CN-H25', 3, 'qu-estequiometria', (r) => {
    const pur = r.escolha([50, 60, 70, 75, 80, 90, 95]), mAm = r.escolha([100, 200, 250, 400, 500, 1000]);
    const certo = mAm * pur / 100 * 56 / 100;
    return {
      enunciado: `Uma amostra de ${mAm} kg de calcário contém ${pur}% de CaCO₃ (o resto são impurezas que não reagem). Por aquecimento: CaCO₃ → CaO + CO₂ (CaCO₃ = 100 g/mol; CaO = 56 g/mol).\n\nA massa máxima de CaO obtida é de`,
      resolucao: `CaCO₃ puro: ${mAm} × ${num(pur / 100, 2)} = ${num(mAm * pur / 100, 1)} kg. 100 kg → 56 kg de CaO, então ${num(mAm * pur / 100, 1)} × 0,56 = **${num(certo, 2)} kg**.`,
      ...montarAlternativas(r, certo, [
        { valor: mAm * 56 / 100, porque: 'Ignorou a pureza da amostra.' },
        { valor: mAm * pur / 100, porque: 'Calculou a massa de CaCO₃ puro, não a de CaO.' },
        { valor: mAm * pur / 100 * 44 / 100, porque: 'Calculou a massa de CO₂.' },
        { valor: mAm * (1 - pur / 100) * 56 / 100, porque: 'Usou a porcentagem de impurezas.' }
      ], (x) => `${num(x, 2)} kg`)
    };
  }),
  qu('ppm', 'qu-solucoes', 'CN-H24', 2, 'qu-solucoes', (r) => {
    const ctx = r.escolha([['flúor', 'água de abastecimento'], ['cloro residual', 'água de piscina'], ['chumbo', 'amostra de água de um rio'], ['mercúrio', 'amostra de peixe']]);
    const ppm = r.escolha([0.5, 0.7, 1.5, 2, 3, 5, 8]), massaKg = r.escolha([2, 4, 5, 10, 20, 50, 100, 1000]);
    const mg = ppm * massaKg;
    return {
      enunciado: `A análise de uma ${ctx[1]} indicou ${num(ppm, 1)} ppm de ${ctx[0]} (em massa).\n\nQuantos miligramas de ${ctx[0]} há em ${num(massaKg, 0)} kg dessa amostra?`,
      resolucao: `1 ppm = 1 mg por kg. ${num(ppm, 1)} mg/kg × ${num(massaKg, 0)} kg = **${num(mg, 1)} mg**.`,
      ...montarAlternativas(r, mg, [
        { valor: mg * 1000, porque: 'Tratou ppm como mg por grama.' },
        { valor: mg / 1000, porque: 'Converteu para gramas sem que isso fosse pedido.' },
        { valor: ppm, porque: 'Deu a concentração, não a massa.' },
        { valor: massaKg / ppm, porque: 'Dividiu a massa da amostra pela concentração.' }
      ], (x) => `${num(x, 3)} mg`)
    };
  })
];

const biologia = [
  bi('monoibridismo', 'bi-genetica', 'CN-H13', 2, 'bi-genetica', (r) => {
    const [carater, dom, rec] = r.escolha([['pelagem de cobaias', 'preta', 'branca'], ['cor das sementes de ervilha', 'amarela', 'verde'], ['capacidade de enrolar a língua', 'enrola', 'não enrola'], ['cor das flores de uma planta', 'roxa', 'branca']]);
    const cruz = r.escolha([['Aa', 'Aa'], ['Aa', 'aa'], ['AA', 'Aa']]);
    const alvo = r.escolha(['recessivo', 'dominante', 'heterozigoto']);
    const filhos = [];
    for (const x of cruz[0]) for (const y of cruz[1]) filhos.push([x, y].sort().join(''));
    const conta = (f) => filhos.filter(f).length / 4 * 100;
    const pR = conta((g) => g === 'aa'), pD = conta((g) => g !== 'aa'), pH = conta((g) => g === 'Aa');
    const certo = alvo === 'recessivo' ? pR : alvo === 'dominante' ? pD : pH;
    const pergunta = alvo === 'recessivo' ? `ter o fenótipo ${rec}` : alvo === 'dominante' ? `ter o fenótipo ${dom}` : 'ser heterozigoto (Aa)';
    return {
      enunciado: `Na ${carater}, o alelo A (${dom}) é dominante sobre a (${rec}). Cruzam-se indivíduos ${cruz[0]} × ${cruz[1]}.\n\nA probabilidade de um descendente ${pergunta} é de`,
      resolucao: `Quadro de Punnett: ${filhos.join(', ')}. Recessivos (aa): ${pct(pR, 0)}; dominantes: ${pct(pD, 0)}; heterozigotos: ${pct(pH, 0)}. Resposta: **${pct(certo, 0)}**.`,
      ...montarAlternativas(r, certo, [
        { valor: alvo === 'recessivo' ? pD : pR, porque: 'Trocou o fenótipo dominante pelo recessivo.' },
        { valor: alvo === 'heterozigoto' ? pD : pH, porque: 'Confundiu genótipo heterozigoto com fenótipo.' },
        { valor: 50, porque: 'Supôs sempre 50% para qualquer cruzamento.' },
        { valor: 100 - certo, porque: 'Calculou o complementar.' },
        { valor: 25, porque: 'Usou a proporção 1/4 do cruzamento Aa × Aa, que não é o caso.' },
        { valor: 75, porque: 'Usou a proporção 3/4 do cruzamento Aa × Aa, que não é o caso.' }
      ], (x) => pct(x, 0))
    };
  }),
  bi('piramide', 'bi-ecologia', 'CN-H14', 2, 'bi-ecologia', (r) => {
    const cadeia = r.escolha([['fitoplâncton', 'zooplâncton', 'sardinhas', 'atum'], ['capim', 'gafanhotos', 'sapos', 'cobras'], ['milho', 'ratos', 'corujas', null], ['algas', 'caramujos', 'peixes', 'garças']]).filter(Boolean);
    const E = r.escolha([10000, 20000, 50000, 100000, 1000000]);
    const nivel = r.int(2, cadeia.length - 1);
    const certo = E / 10 ** nivel;
    return {
      enunciado: `Na cadeia ${cadeia.join(' → ')}, os produtores fixam ${num(E, 0)} kcal/m² por ano. Considere que apenas cerca de 10% da energia passa de um nível trófico ao seguinte.\n\nQuanta energia chega aos ${cadeia[nivel]}?`,
      resolucao: `Os ${cadeia[nivel]} estão ${nivel} passagem(ns) acima dos produtores: ${num(E, 0)} × 0,1^{${nivel}} = **${num(certo, 1)} kcal/m²·ano**. O restante é gasto na respiração ou fica em restos não consumidos.`,
      ...montarAlternativas(r, certo, [
        { valor: E / 10 ** (nivel + 1), porque: 'Contou um nível a mais.' },
        { valor: E / 10 ** (nivel - 1), porque: 'Contou um nível a menos.' },
        { valor: E * (1 - 0.1 * nivel), porque: 'Subtraiu 10% por nível, em vez de conservar só 10%.' },
        { valor: E / (10 * nivel), porque: 'Dividiu por 10 vezes o número de níveis, em vez de 10 elevado a ele.' }
      ], (x) => `${num(x, 2)} kcal/m²·ano`)
    };
  }),
  bi('heranca-dois-filhos', 'bi-genetica', 'CN-H13', 3, 'bi-genetica', (r) => {
    const doenca = r.escolha(['albinismo', 'fibrose cística', 'fenilcetonúria', 'anemia falciforme']);
    const n = r.escolha([2, 3, 4]);
    const alvo = r.escolha(['todos afetados', 'nenhum afetado', 'ao menos um afetado']);
    const p = alvo === 'todos afetados' ? 0.25 ** n : alvo === 'nenhum afetado' ? 0.75 ** n : 1 - 0.75 ** n;
    const base = alvo === 'todos afetados' ? 0.25 : 0.75;
    return {
      enunciado: `O ${doenca} tem herança autossômica recessiva. Um casal, ambos heterozigotos, planeja ter ${n} filhos.\n\nA probabilidade de ${alvo === 'todos afetados' ? `os ${n} filhos serem afetados` : alvo === 'nenhum afetado' ? `nenhum dos ${n} filhos ser afetado` : `pelo menos um dos ${n} filhos ser afetado`} é de, aproximadamente,`,
      resolucao: `Por filho: P(afetado) = 1/4; P(não afetado) = 3/4. Eventos independentes: ${alvo === 'ao menos um afetado' ? `1 − (3/4)^{${n}}` : `(${alvo === 'todos afetados' ? '1/4' : '3/4'})^{${n}}`} ≈ **${pct(p * 100, 1)}**.`,
      ...montarAlternativas(r, p * 100, [
        { valor: (alvo === 'ao menos um afetado' ? 0.25 : base) * 100, porque: 'Calculou para um único filho.' },
        { valor: (alvo === 'ao menos um afetado' ? 0.25 * n : base * n) * 100, porque: 'Somou as probabilidades em vez de multiplicar.' },
        { valor: (1 - p) * 100, porque: 'Calculou o complementar.' },
        { valor: 0.5 ** n * 100, porque: 'Usou 1/2 por filho, como se um dos pais fosse homozigoto.' }
      ], (x) => pct(x, 1))
    };
  })
];

export default [...fisica, ...quimica, ...biologia];
// RNCWEB
