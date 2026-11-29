import { todos, salvar } from '../nucleo/banco.js';
import { avisar } from '../nucleo/interface.js';
import { emitir } from '../nucleo/eventos.js';
import { debounce } from '../nucleo/util.js';
import { obterResumo } from './registro.js';

const t = (r, chave) => r.totais[chave] ?? 0;

export const CONQUISTAS = [
  { id: 'primeiro-passo', nome: 'Primeiro passo', descricao: 'Fez a primeira atividade de estudo.', icone: 'raio', teste: (r) => r.xp > 0 },
  { id: 'primeira-aula', nome: 'Aula concluída', descricao: 'Concluiu a primeira aula completa.', icone: 'play-circulo', teste: (r) => t(r, 'aula') >= 1 },
  { id: 'cinco-aulas', nome: 'Ritmo de estudo', descricao: 'Concluiu 5 aulas.', icone: 'livro-aberto', teste: (r) => t(r, 'aula') >= 5 },
  { id: 'vinte-aulas', nome: 'Maratonista', descricao: 'Concluiu 20 aulas.', icone: 'livros', teste: (r) => t(r, 'aula') >= 20 },
  { id: 'dez-questoes', nome: 'Aquecimento', descricao: 'Respondeu 10 questões.', icone: 'check-quadrado', teste: (r) => t(r, 'questao') >= 10 },
  { id: 'cem-questoes', nome: 'Centena', descricao: 'Respondeu 100 questões.', icone: 'trofeu', teste: (r) => t(r, 'questao') >= 100 },
  { id: 'quinhentas-questoes', nome: 'Banco esgotado?', descricao: 'Respondeu 500 questões.', icone: 'medalha', teste: (r) => t(r, 'questao') >= 500 },
  { id: 'sequencia-3', nome: 'Três seguidos', descricao: 'Estudou 3 dias seguidos.', icone: 'raio', teste: (r) => r.maiorSequencia >= 3 },
  { id: 'sequencia-7', nome: 'Semana cheia', descricao: 'Estudou 7 dias seguidos.', icone: 'calendario', teste: (r) => r.maiorSequencia >= 7 },
  { id: 'sequencia-30', nome: 'Hábito formado', descricao: 'Estudou 30 dias seguidos.', icone: 'medalha', teste: (r) => r.maiorSequencia >= 30 },
  { id: 'primeiro-simulado', nome: 'Prova de fogo', descricao: 'Concluiu o primeiro simulado.', icone: 'documento', teste: (r) => t(r, 'simulado') >= 1 },
  { id: 'cinco-simulados', nome: 'Treino de prova', descricao: 'Concluiu 5 simulados.', icone: 'ampulheta', teste: (r) => t(r, 'simulado') >= 5 },
  { id: 'primeira-redacao', nome: 'Primeira redação', descricao: 'Escreveu uma redação com pelo menos 7 linhas.', icone: 'lapis', teste: (r) => t(r, 'redacao') >= 1 },
  { id: 'dez-redacoes', nome: 'Mão treinada', descricao: 'Escreveu 10 redações.', icone: 'caneta', teste: (r) => t(r, 'redacao') >= 10 },
  { id: 'cinquenta-cartoes', nome: 'Memória ativa', descricao: 'Revisou 50 flashcards.', icone: 'flashcard', teste: (r) => t(r, 'cartao') >= 50 },
  { id: 'quinhentos-cartoes', nome: 'Repetição espaçada', descricao: 'Revisou 500 flashcards.', icone: 'cerebro', teste: (r) => t(r, 'cartao') >= 500 },
  { id: 'uma-hora', nome: 'Uma hora de foco', descricao: 'Somou 1 hora de estudo ativo num único dia.', icone: 'relogio', teste: (r) => r.diarios.some((d) => d.ativoMs >= 3_600_000) },
  { id: 'dez-horas', nome: 'Dez horas', descricao: 'Somou 10 horas de estudo ativo.', icone: 'ampulheta', teste: (r) => r.ativoTotalMs >= 36_000_000 },
  { id: 'cem-horas', nome: 'Cem horas', descricao: 'Somou 100 horas de estudo ativo.', icone: 'trofeu', teste: (r) => r.ativoTotalMs >= 360_000_000 },
  { id: 'laboratorista', nome: 'Cientista', descricao: 'Explorou 5 laboratórios virtuais.', icone: 'frasco', teste: (r) => t(r, 'laboratorio') >= 5 },
  { id: 'plano-dez', nome: 'Plano em dia', descricao: 'Concluiu 10 itens do plano de estudos.', icone: 'check', teste: (r) => t(r, 'plano') >= 10 },
  { id: 'revisor', nome: 'Revisor', descricao: 'Fez 10 revisões de aula no prazo.', icone: 'revisao', teste: (r) => t(r, 'revisao') >= 10 }
];

async function verificar() {
  const [resumo, obtidas] = await Promise.all([obterResumo(), todos('conquistas')]);
  const jaTem = new Set(obtidas.map((c) => c.id));
  for (const c of CONQUISTAS) {
    if (jaTem.has(c.id) || !c.teste(resumo)) continue;
    await salvar('conquistas', { id: c.id, obtidaEm: Date.now(), vista: false });
    avisar(`Conquista desbloqueada: ${c.nome}`, { tipo: 'conquista', duracao: 5200 });
    emitir('conquista:nova', c);
  }
}

export const verificarConquistas = debounce(() => verificar().catch(console.error), 600);
// RNCWEB
