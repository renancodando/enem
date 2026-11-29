// Questões de fixação montadas a partir dos cartões das aulas: a pergunta é a frente, a certa é o verso,
// e as erradas são versos de cartões de OUTRAS aulas da mesma disciplina (perto do assunto, mas não a resposta). RNCWEB
import { criarSorteio } from './base.js';

const LETRAS = ['A', 'B', 'C', 'D', 'E'];
const curto = (t) => (t.length > 90 ? `${t.slice(0, 87)}…` : t);

// distrator bom tem a mesma “cara” da resposta: ano com ano, nome curto com nome curto, frase com frase
const perfil = (t) => ({ tam: t.length, digito: /\d/.test(t), curto: t.split(/\s+/).length <= 3 });
const distancia = (x, y) => Math.abs(x.tam - y.tam) / Math.max(x.tam, y.tam) + (x.digito !== y.digito) + (x.curto !== y.curto);

export function questoesDeCartoes(aulas) {
  const cartoes = aulas.flatMap((a) => (a.flashcards ?? []).map((c) => ({ ...c, aula: a.id, disciplina: a.disciplina, area: a.area, p: perfil(c.verso) })));
  const saida = [];
  for (const a of aulas) {
    let banco = cartoes.filter((c) => c.disciplina === a.disciplina && c.aula !== a.id);
    // disciplina pequena (Inglês, TIC…) pega emprestado da mesma área para ter distratores suficientes
    if (banco.length < 8) banco = cartoes.filter((c) => c.area === a.area && c.aula !== a.id);
    if (banco.length < 4) continue;
    (a.flashcards ?? []).forEach((c, i) => {
      const id = `c-${a.id}-${i}`;
      const r = criarSorteio(id);
      const alvo = perfil(c.verso);
      const candidatos = banco.map((o) => ({ o, d: distancia(alvo, o.p) + r() * 0.15 })).sort((x, y) => x.d - y.d).slice(0, 14).map((x) => x.o);
      const usados = new Set([c.verso.trim().toLowerCase()]);
      const erradas = [];
      for (const o of candidatos) {
        if (erradas.length === 4) break;
        const chave = o.verso.trim().toLowerCase();
        if (usados.has(chave)) continue;
        usados.add(chave);
        erradas.push(o);
      }
      if (erradas.length < 4) return;
      const opcoes = [{ texto: c.verso, certa: true }, ...erradas.map((o) => ({ texto: o.verso, de: o.frente }))];
      for (let k = opcoes.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [opcoes[k], opcoes[j]] = [opcoes[j], opcoes[k]]; }
      const correta = opcoes.findIndex((o) => o.certa);
      saida.push({
        id, area: a.area, disciplina: a.disciplina, topico: a.topico, aula: a.id, habilidade: a.habilidades?.[0], dificuldade: 1,
        autoral: true, gerada: true, origem: 'cartao', modelo: `cartoes-${a.id}`,
        enunciado: `Revisão da aula “${a.tituloCurto ?? a.titulo}”.\n\n${c.frente}${/[?:]$/.test(c.frente.trim()) ? '' : ' — qual alternativa corresponde?'}`,
        alternativas: opcoes.map((o) => o.texto),
        correta,
        resolucao: `**${LETRAS[correta]})** ${c.verso}\n\nAs outras alternativas são respostas de outros cartões de ${a.disciplina === 'redacao' ? 'Redação' : 'aulas da mesma disciplina'} — revise a diferença entre eles.`,
        porQue: opcoes.map((o) => (o.certa ? 'Correta.' : `Esta é a resposta de outra pergunta: “${curto(o.de)}”.`))
      });
    });
  }
  return saida;
}
