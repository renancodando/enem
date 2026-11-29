// Avaliador de expressões matemáticas sem eval: tokeniza, converte para pós-fixa (shunting-yard) e calcula. RNCWEB
const FUNCOES = {
  sen: Math.sin, sin: Math.sin, cos: Math.cos, tg: Math.tan, tan: Math.tan,
  arcsen: Math.asin, asin: Math.asin, arccos: Math.acos, acos: Math.acos, arctg: Math.atan, atan: Math.atan,
  log: Math.log10, ln: Math.log, raiz: Math.sqrt, sqrt: Math.sqrt, abs: Math.abs, exp: Math.exp
};
const TRIGO = new Set(['sen', 'sin', 'cos', 'tg', 'tan']);
const TRIGO_INV = new Set(['arcsen', 'asin', 'arccos', 'acos', 'arctg', 'atan']);
const CONSTANTES = { pi: Math.PI, 'π': Math.PI, e: Math.E };
const PRECEDENCIA = { '+': 1, '-': 1, '*': 2, '/': 2, 'neg': 3, '^': 4 };

export class ErroExpressao extends Error {}

export function tokenizar(texto) {
  const s = texto.replace(/\s+/g, '').replace(/×/g, '*').replace(/[÷:]/g, '/').replace(/−/g, '-').replace(/√/g, 'raiz').replace(/,/g, '.');
  const tokens = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/[0-9.]/.test(c)) {
      let n = c;
      while (i + 1 < s.length && /[0-9.]/.test(s[i + 1])) n += s[++i];
      if ((n.match(/\./g) ?? []).length > 1) throw new ErroExpressao(`Número inválido: ${n}`);
      tokens.push({ t: 'num', v: Number(n) });
    } else if (/[a-zπ]/i.test(c)) {
      let nome = c;
      while (i + 1 < s.length && /[a-z]/i.test(s[i + 1])) nome += s[++i];
      nome = nome.toLowerCase();
      if (nome in FUNCOES) tokens.push({ t: 'fn', v: nome });
      else if (nome in CONSTANTES) tokens.push({ t: 'num', v: CONSTANTES[nome] });
      else if (nome === 'x') tokens.push({ t: 'var' });
      else throw new ErroExpressao(`Não conheço “${nome}”`);
    } else if ('+-*/^%()!'.includes(c)) tokens.push({ t: 'op', v: c });
    else throw new ErroExpressao(`Símbolo inválido: ${c}`);
    i++;
  }
  // multiplicação implícita: 2x, 2(3), (1)(2), 2π, x(…)
  const saida = [];
  for (const tk of tokens) {
    const ant = saida.at(-1);
    const fimValor = ant && (ant.t === 'num' || ant.t === 'var' || (ant.t === 'op' && (ant.v === ')' || ant.v === '!' || ant.v === '%')));
    const inicioValor = tk.t === 'num' || tk.t === 'var' || tk.t === 'fn' || (tk.t === 'op' && tk.v === '(');
    if (fimValor && inicioValor) saida.push({ t: 'op', v: '*' });
    saida.push(tk);
  }
  return saida;
}

function posfixa(tokens) {
  const saida = [];
  const pilha = [];
  let anterior = null;
  for (const tk of tokens) {
    if (tk.t === 'num' || tk.t === 'var') saida.push(tk);
    else if (tk.t === 'fn') pilha.push(tk);
    else if (tk.v === '(') pilha.push(tk);
    else if (tk.v === ')') {
      while (pilha.length && pilha.at(-1).v !== '(') saida.push(pilha.pop());
      if (!pilha.length) throw new ErroExpressao('Parêntese fechado sem abrir');
      pilha.pop();
      if (pilha.at(-1)?.t === 'fn') saida.push(pilha.pop());
    } else if (tk.v === '!' || tk.v === '%') saida.push({ t: 'op', v: tk.v });
    else {
      let op = tk.v;
      const unario = op === '-' || op === '+';
      if (unario && (!anterior || (anterior.t === 'op' && ![')', '!', '%'].includes(anterior.v)) || anterior.t === 'fn')) {
        if (op === '+') { anterior = tk; continue; }
        op = 'neg';
      }
      // operador unário prefixo não desempilha nada: em 2^-1 o sinal pertence ao expoente
      while (op !== 'neg' && pilha.length) {
        const topo = pilha.at(-1);
        if (topo.t === 'fn') { saida.push(pilha.pop()); continue; }
        if (topo.v === '(') break;
        const pTopo = PRECEDENCIA[topo.v], pOp = PRECEDENCIA[op];
        if (pTopo > pOp || (pTopo === pOp && op !== '^' && op !== 'neg')) saida.push(pilha.pop());
        else break;
      }
      pilha.push({ t: 'op', v: op });
    }
    anterior = tk;
  }
  while (pilha.length) {
    const tk = pilha.pop();
    if (tk.v === '(') throw new ErroExpressao('Falta fechar parêntese');
    saida.push(tk);
  }
  return saida;
}

function fatorial(n) {
  if (n < 0 || !Number.isInteger(n)) throw new ErroExpressao('Fatorial só de inteiros não negativos');
  if (n > 170) return Infinity;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

export function compilar(texto, { graus = false } = {}) {
  const programa = posfixa(tokenizar(texto));
  if (!programa.length) throw new ErroExpressao('Expressão vazia');
  return (x = 0) => {
    const p = [];
    for (const tk of programa) {
      if (tk.t === 'num') p.push(tk.v);
      else if (tk.t === 'var') p.push(x);
      else if (tk.t === 'fn') {
        if (!p.length) throw new ErroExpressao(`Faltou o argumento de ${tk.v}`);
        let a = p.pop();
        if (graus && TRIGO.has(tk.v)) a = (a * Math.PI) / 180;
        let r = FUNCOES[tk.v](a);
        if (graus && TRIGO_INV.has(tk.v)) r = (r * 180) / Math.PI;
        p.push(r);
      } else if (tk.v === 'neg') p.push(-p.pop());
      else if (tk.v === '!') p.push(fatorial(p.pop()));
      else if (tk.v === '%') p.push(p.pop() / 100);
      else {
        const b = p.pop(), a = p.pop();
        if (a === undefined || b === undefined) throw new ErroExpressao('Operação incompleta');
        p.push(tk.v === '+' ? a + b : tk.v === '-' ? a - b : tk.v === '*' ? a * b : tk.v === '/' ? a / b : a ** b);
      }
    }
    if (p.length !== 1) throw new ErroExpressao('Expressão mal formada');
    return p[0];
  };
}

export const avaliar = (texto, opcoes) => compilar(texto, opcoes)();

export function formatarResultado(v) {
  if (!Number.isFinite(v)) return Number.isNaN(v) ? 'indefinido' : v > 0 ? '∞' : '−∞';
  if (Math.abs(v) >= 1e12 || (Math.abs(v) < 1e-6 && v !== 0)) return v.toExponential(6).replace('.', ',');
  return String(+v.toPrecision(12)).replace('.', ',');
}
