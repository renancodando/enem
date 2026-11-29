import '../estilos/paginas.css';
import { html, bruto, delegar } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { avisar } from '../nucleo/interface.js';
import { navegar } from '../nucleo/roteador.js';
import { AREAS, DISCIPLINAS, DIFICULDADES, nomeDisciplina } from '../conteudo/catalogo.js';
import { TOPICOS, topicoPorId } from '../conteudo/topicos.js';
import { INDICE } from '../conteudo/indice.gerado.js';
import { criarSimulado } from '../servicos/simulados.js';

// uma lista por assunto e nível: só aparece se houver questões suficientes — nada de lista com 1 questão fingindo ser lista
const MINIMO = 3;
const POR_LISTA = 10;
const NIVEIS = [['1', 'Fácil'], ['2', 'Média'], ['3', 'Difícil']];

function listasDoTopico(t) {
  const n = INDICE.niveisPorTopico?.[t.id] ?? [0, 0, 0];
  const total = n[0] + n[1] + n[2];
  const listas = NIVEIS.filter(([d]) => n[d - 1] >= MINIMO).map(([d, rot]) => ({ dificuldade: d, rotulo: rot, n: n[d - 1] }));
  if (total >= 5) listas.push({ dificuldade: '', rotulo: 'Mista', n: total });
  return listas;
}

export default async function montar(alvo) {
  const porDisciplina = Object.entries(TOPICOS).map(([d, tops]) => ({ d, tops: tops.map((t) => ({ ...t, listas: listasDoTopico(t) })).filter((t) => t.listas.length) })).filter((x) => x.tops.length);
  const total = porDisciplina.reduce((s, x) => s + x.tops.reduce((s2, t) => s2 + t.listas.length, 0), 0);
  alvo.innerHTML = html`
    <section class="pagina" data-area="humanas">
      <header class="cabecalho-pagina">
        <div><p class="sobretitulo">Listas de exercícios</p><h1>Treino <em>por assunto</em> e por nível</h1>
          <p>Cada lista sorteia até ${POR_LISTA} questões do banco (escritas à mão primeiro, geradas completando) e corrige como um simulado, com histórico e caderno de erros.</p></div>
        <a class="botao" href="#/simulados">${bruto(icone('seta-esquerda'))}Simulados</a>
      </header>
      <p class="nota-honesta">${bruto(icone('info'))}<span>${total} listas disponíveis em ${porDisciplina.reduce((s, x) => s + x.tops.length, 0)} assuntos. Só mostramos um nível quando há pelo menos ${MINIMO} questões dele; assuntos sem questões suficientes ainda ficam de fora em vez de aparecer com listas vazias.</span></p>
      ${AREAS.filter((a) => porDisciplina.some((x) => DISCIPLINAS[x.d]?.area === a.id)).map((a) => html`
        <section class="secao" data-area="${a.id}" style="margin-bottom:22px">
          <div class="titulo-secao"><h2>${a.nome}</h2></div>
          ${porDisciplina.filter((x) => DISCIPLINAS[x.d]?.area === a.id).map((x) => html`
            <details class="cadernos" open>
              <summary>${nomeDisciplina(x.d)} · ${x.tops.reduce((s, t) => s + t.listas.length, 0)} listas</summary>
              <ul class="lista-cadernos">${x.tops.map((t) => html`
                <li><span>${t.nome}</span><span class="links-caderno">${t.listas.map((l) => html`<button type="button" class="botao botao-pequeno ${l.dificuldade ? 'botao-fantasma' : 'botao-primario'}" data-acao="lista" data-topico="${t.id}" data-dificuldade="${l.dificuldade}" aria-label="Lista ${l.rotulo.toLowerCase()} de ${t.nome} (${l.n} questões no banco)">${l.rotulo} <small>(${l.n.toLocaleString('pt-BR')})</small></button>`)}</span></li>`)}
              </ul>
            </details>`)}
        </section>`)}
    </section>`;
  return delegar(alvo, 'click', {
    lista: async (_, b) => {
      b.disabled = true;
      const t = topicoPorId(b.dataset.topico);
      const dificuldade = b.dataset.dificuldade;
      const filtro = { topico: t.id, ...(dificuldade ? { dificuldade } : {}) };
      const sim = await criarSimulado({ tipo: 'lista', filtro, quantidade: POR_LISTA, titulo: `Lista: ${t.nome}${dificuldade ? ` — ${DIFICULDADES[dificuldade].toLowerCase()}` : ''}` });
      b.disabled = false;
      if (!sim) { avisar('Não há questões suficientes para essa lista.', { tipo: 'erro' }); return; }
      navegar(`simulados/${sim.id}`);
    }
  });
}
// RNCWEB
