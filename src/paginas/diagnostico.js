// Diagnóstico inicial: autoavaliação + um punhado de questões por área para calibrar o plano. RNCWEB
import '../estilos/paginas.css';
import '../estilos/leitor.css';
import { html, bruto, $, delegar } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { avisar } from '../nucleo/interface.js';
import { embaralhar } from '../nucleo/util.js';
import { AREAS } from '../conteudo/catalogo.js';
import { obterPerfil, atualizarPerfil } from '../servicos/perfil.js';
import { questoesParaFiltro } from '../servicos/simulados.js';
import { registrarTentativa } from '../servicos/questoes.js';
import { regenerarPlano } from '../servicos/plano.js';
import { htmlQuestao } from '../componentes/questao.js';

const POR_AREA = 3;

export default async function montar(alvo) {
  const perfil = await obterPerfil();
  const areasProva = AREAS.filter((a) => a.questoesProva);
  const questoes = [];
  for (const a of areasProva) {
    const banco = await questoesParaFiltro({ area: a.id });
    const faceis = banco.filter((q) => q.dificuldade <= 2);
    questoes.push(...embaralhar(faceis.length >= POR_AREA ? faceis : banco).slice(0, POR_AREA));
  }
  let etapa = 0;
  const respostas = {};
  let inicio = performance.now();

  const passoAutoavaliacao = () => html`
    <section class="cartao secao">
      <h2>1. Como você se sente em cada área?</h2>
      <p class="secao-intro">Sem pressão: isso só serve para o plano dar mais tempo ao que você precisa. 1 = começando do zero · 5 = domino bem.</p>
      ${AREAS.map((a) => html`<label class="campo lab-deslizante" data-area="${a.id}"><span>${a.nome} <output>${perfil.niveis[a.id]}</output></span><input type="range" min="1" max="5" step="1" name="nivel-${a.id}" value="${perfil.niveis[a.id]}"></label>`)}
      <button class="botao botao-primario" data-acao="avancar">${questoes.length ? `Continuar para ${questoes.length} questões rápidas` : 'Concluir diagnóstico'}${bruto(icone('seta-direita'))}</button>
    </section>`;

  const passoQuestao = (i) => html`
    <p class="rotulo">Questão ${i + 1} de ${questoes.length} · ${AREAS.find((a) => a.id === questoes[i].area)?.nome}</p>
    <div data-area="${questoes[i].area}">${htmlQuestao(questoes[i], { numero: i + 1, modo: 'simulado' })}</div>
    <div class="acoes" style="justify-content:space-between;margin-top:12px">
      <button class="botao botao-fantasma" data-acao="pular">Não sei — pular</button>
      <button class="botao botao-primario" data-acao="responder">${i === questoes.length - 1 ? 'Ver resultado' : 'Próxima'}${bruto(icone('seta-direita'))}</button>
    </div>`;

  async function concluir() {
    const niveis = { ...perfil.niveis };
    for (const a of AREAS) {
      const qs = questoes.filter((q) => q.area === a.id);
      if (!qs.length) continue;
      const taxa = qs.filter((q) => respostas[q.id] === q.correta).length / qs.length;
      niveis[a.id] = Math.max(1, Math.min(5, Math.round((niveis[a.id] + (1 + 4 * taxa)) / 2)));
    }
    await atualizarPerfil({ niveis, diagnosticoFeito: true, diagnosticoEm: Date.now() });
    await regenerarPlano({ forcar: true });
    $('[data-etapa]', alvo).innerHTML = html`
      <section class="cartao secao">
        <h2>Pronto! Seu plano foi ajustado.</h2>
        <ul class="lista-simples">${AREAS.map((a) => html`<li style="display:flex;justify-content:space-between"><span>${a.nome}</span><strong>nível ${niveis[a.id]} de 5</strong></li>`)}</ul>
        <p class="secao-intro">${questoes.length ? 'O nível combina o que você declarou com o seu acerto nas questões rápidas.' : 'O nível considera o que você declarou; conforme você responder questões, o plano se ajusta sozinho.'} As respostas foram para o seu histórico e os erros para o caderno de erros.</p>
        <div class="acoes"><a class="botao botao-primario" href="#/plano">Ver meu plano</a><a class="botao" href="#/">Voltar ao início</a></div>
      </section>`;
  }

  alvo.innerHTML = html`
    <section class="pagina" data-area="natureza">
      <header class="cabecalho-pagina"><div><p class="sobretitulo">Diagnóstico inicial</p><h1>Vamos entender <em>seu ponto de partida</em></h1>
        <p>Leva uns 10 minutos. O resultado ajusta a distribuição do plano entre as áreas — dá para refazer quando quiser.</p></div></header>
      <div data-etapa>${passoAutoavaliacao()}</div>
    </section>`;

  const aoMudar = (e) => { const r = e.target.closest('input[type="range"]'); if (r) r.previousElementSibling.lastElementChild.textContent = r.value; };
  alvo.addEventListener('input', aoMudar);
  const soltar = delegar(alvo, 'click', {
    avancar: async () => {
      const niveis = { ...perfil.niveis };
      alvo.querySelectorAll('input[type="range"]').forEach((r) => { niveis[r.name.replace('nivel-', '')] = Number(r.value); });
      perfil.niveis = niveis;
      if (!questoes.length) return concluir();
      etapa = 0;
      inicio = performance.now();
      $('[data-etapa]', alvo).innerHTML = passoQuestao(etapa);
    },
    responder: async () => {
      const q = questoes[etapa];
      const marcada = $('input:checked', alvo);
      if (!marcada) { avisar('Marque uma alternativa ou use “Não sei — pular”.'); return; }
      respostas[q.id] = Number(marcada.value);
      await registrarTentativa(q, respostas[q.id], performance.now() - inicio, 'diagnostico');
      proxima();
    },
    pular: () => proxima()
  });
  function proxima() {
    etapa++;
    inicio = performance.now();
    if (etapa >= questoes.length) concluir();
    else { $('[data-etapa]', alvo).innerHTML = passoQuestao(etapa); scrollTo({ top: 0, behavior: 'smooth' }); }
  }
  return () => { soltar(); alvo.removeEventListener('input', aoMudar); };
}
