import { todos, salvar, obter } from '../nucleo/banco.js';
import { hoje } from '../nucleo/util.js';
import { CONQUISTAS } from './conquistas.js';

// notificações são derivadas do estado real; só guardamos o que já foi visto
export async function listarNotificacoes() {
  const dia = hoje();
  const [revisoes, cartoes, plano, conquistas, vistas] = await Promise.all([
    todos('revisoes', { indice: 'data', ate: dia }),
    todos('cartoes', { indice: 'proxima', ate: dia }),
    todos('plano', { indice: 'data', ate: dia }),
    todos('conquistas'),
    obter('perfil', 'notificacoes-vistas')
  ]);
  const lidas = new Set(vistas?.ids ?? []);
  const lista = [];
  const revPend = revisoes.filter((r) => !r.feita);
  if (revPend.length) lista.push({ id: `rev-${dia}-${revPend.length}`, icone: 'revisao', titulo: `${revPend.length} ${revPend.length === 1 ? 'revisão de aula' : 'revisões de aula'} para hoje`, detalhe: 'Revisar no prazo fixa a memória de longo prazo.', link: '#/revisao' });
  if (cartoes.length) lista.push({ id: `car-${dia}-${cartoes.length}`, icone: 'flashcard', titulo: `${cartoes.length} ${cartoes.length === 1 ? 'flashcard vencido' : 'flashcards vencidos'}`, detalhe: 'Leva poucos minutos.', link: '#/revisao' });
  const atrasados = plano.filter((i) => i.data < dia && !i.concluido);
  if (atrasados.length) lista.push({ id: `atr-${dia}-${atrasados.length}`, icone: 'calendario', titulo: `${atrasados.length} ${atrasados.length === 1 ? 'item ficou' : 'itens ficaram'} para trás no plano`, detalhe: 'O plano já redistribuiu essas atividades nos próximos dias.', link: '#/plano' });
  for (const c of conquistas.filter((c) => !c.vista)) {
    const def = CONQUISTAS.find((d) => d.id === c.id);
    if (def) lista.push({ id: `cq-${c.id}`, icone: def.icone, titulo: `Conquista: ${def.nome}`, detalhe: def.descricao, link: '#/jornada?secao=conquistas', conquista: c });
  }
  return lista.map((n) => ({ ...n, lida: lidas.has(n.id) }));
}

export async function marcarNotificacoesLidas(lista) {
  await salvar('perfil', { chave: 'notificacoes-vistas', ids: lista.map((n) => n.id).slice(-60) });
  for (const n of lista) if (n.conquista) await salvar('conquistas', { ...n.conquista, vista: true });
}
// RNCWEB
