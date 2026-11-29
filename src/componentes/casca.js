import { $, $$, escapar } from '../nucleo/html.js';
import { ouvir } from '../nucleo/eventos.js';
import { icone } from '../nucleo/icones.js';
import { abrirMenu } from '../nucleo/interface.js';
import { formatarNumero, formatarRelogio, debounce, formatarData } from '../nucleo/util.js';
import { obterPerfil, inicialDoNome } from '../servicos/perfil.js';
import { obterResumo } from '../servicos/registro.js';

const lateral = () => $('#lateral');

function alternarGaveta(abrir) {
  const el = lateral();
  const aberta = abrir ?? !el.hasAttribute('data-aberta');
  el.toggleAttribute('data-aberta', aberta);
  $('#veu').hidden = !aberta;
  for (const b of $$('#abrir-menu, #abrir-menu-inferior')) b.setAttribute('aria-expanded', String(aberta));
  document.body.style.overflow = aberta && innerWidth < 900 ? 'hidden' : '';
  if (aberta) el.querySelector('[aria-current="page"], a')?.focus({ preventScroll: true });
}

function marcarRota(secao) {
  for (const a of $$('[data-rota]')) {
    if (a.dataset.rota === secao) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
}

async function atualizarIndicadores() {
  const [perfil, resumo] = await Promise.all([obterPerfil(), obterResumo()]);
  const seq = resumo.sequencia;
  $('[data-valor="sequencia"]').textContent = `${seq} ${seq === 1 ? 'dia' : 'dias'}`;
  $('#pilula-sequencia').setAttribute('aria-label', `Sequência de ${seq} ${seq === 1 ? 'dia estudado' : 'dias estudados'}`);
  $('[data-valor="xp"]').textContent = `${formatarNumero(resumo.xp)} XP`;
  $('#pilula-xp').setAttribute('aria-label', `${formatarNumero(resumo.xp)} pontos de experiência, nível ${resumo.nivel}`);
  $('[data-valor="inicial"]').textContent = inicialDoNome(perfil.nome);
}

async function atualizarSino() {
  const { listarNotificacoes } = await import('../servicos/notificacoes.js');
  const lista = await listarNotificacoes();
  $('.sino-ponto').hidden = !lista.some((n) => !n.lida);
  $('#sino').setAttribute('aria-label', lista.length ? `Notificações: ${lista.length}` : 'Notificações');
  return lista;
}

async function abrirNotificacoes(botao) {
  const lista = await atualizarSino();
  const itens = lista.length
    ? lista.map((n) => `<a href="${n.link}" class="notificacao">${icone(n.icone)}<span>${escapar(n.titulo)}<small>${escapar(n.detalhe)}</small></span></a>`).join('')
    : `<p style="padding:14px 12px;color:var(--texto-2);font-size:.9rem">Nada pendente por aqui. Revisões vencidas, itens atrasados do plano e conquistas novas aparecem neste lugar.</p>`;
  abrirMenu(botao, `<div style="max-width:340px">${itens}</div>`);
  const { marcarNotificacoesLidas } = await import('../servicos/notificacoes.js');
  marcarNotificacoesLidas(lista);
  $('.sino-ponto').hidden = true;
}

async function abrirPerfil(botao) {
  const [perfil, resumo] = await Promise.all([obterPerfil(), obterResumo()]);
  abrirMenu(botao, `
    <div style="padding:10px 12px 12px;display:flex;gap:12px;align-items:center">
      <span class="avatar">${escapar(inicialDoNome(perfil.nome))}</span>
      <span style="line-height:1.3"><strong>${escapar(perfil.nome || 'Estudante')}</strong><br><small style="color:var(--texto-3)">Nível ${resumo.nivel} · meta Enem ${perfil.metaAno}</small></span>
    </div>
    <hr>
    <a href="#/jornada">${icone('barras')}Minha Jornada</a>
    <a href="#/plano">${icone('calendario')}Plano de estudos</a>
    <a href="#/materiais/pomodoro">${icone('relogio')}Pomodoro e modo foco</a>
    <a href="#/materiais/anotacoes">${icone('nota')}Minhas anotações</a>
    <hr>
    <a href="#/configuracoes">${icone('engrenagem')}Configurações</a>
    <a href="#/configuracoes?secao=dados">${icone('exportar')}Backup do progresso</a>
    <p style="padding:8px 12px 4px;font-size:.72rem;color:var(--texto-3)">Seus dados ficam só neste aparelho. Desde ${formatarData(perfil.criadoEm, { curta: true })}.</p>`);
}

function instalarChipCronometro() {
  const chip = $('#cronometro-chip');
  ouvir('cronometro:tique', ({ estado, sessaoMs, contexto }) => {
    if (!contexto) { chip.hidden = true; return; }
    chip.hidden = false;
    chip.dataset.estado = estado === 'ativo' ? 'ativo' : 'pausado';
    const rotulo = estado === 'ativo' ? 'estudando' : estado === 'oculto' ? 'pausado' : 'pausado por inatividade';
    chip.textContent = `${formatarRelogio(sessaoMs)} · ${rotulo}`;
    chip.title = 'Só conta tempo com a aba visível e com atividade recente.';
  });
}

function instalarTeclado() {
  const vv = window.visualViewport;
  if (!vv) return;
  const verificar = () => document.documentElement.classList.toggle('teclado-aberto', innerHeight - vv.height > 140);
  vv.addEventListener('resize', verificar);
}

async function abrirBusca(termo = '') {
  const { abrirPaleta } = await import('./paleta-busca.js');
  abrirPaleta(termo);
}

export function iniciarCasca() {
  for (const a of $$('.nav-principal a')) a.dataset.dica = a.textContent.trim();
  $('#abrir-menu').onclick = () => alternarGaveta();
  $('#abrir-menu-inferior').onclick = () => alternarGaveta();
  $('#veu').onclick = () => alternarGaveta(false);
  lateral().addEventListener('click', (e) => { if (e.target.closest('a')) alternarGaveta(false); });
  $('#busca-gatilho').onclick = () => abrirBusca();
  $('#sino').onclick = (e) => abrirNotificacoes(e.currentTarget);
  $('#perfil-botao').onclick = (e) => abrirPerfil(e.currentTarget);

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      abrirBusca();
    } else if (e.key === '/' && !e.target.closest('input, textarea, select, [contenteditable]')) {
      e.preventDefault();
      abrirBusca();
    } else if (e.key === 'Escape' && lateral().hasAttribute('data-aberta')) {
      alternarGaveta(false);
    }
  });

  ouvir('rota:mudou', ({ secao }) => marcarRota(secao));
  const atualizar = debounce(() => atualizarIndicadores().catch(console.error), 400);
  ouvir('progresso:atualizado', atualizar);
  ouvir('perfil:atualizado', atualizar);
  ouvir('conquista:nova', () => atualizarSino());
  atualizarIndicadores().catch(console.error);
  setTimeout(() => atualizarSino().catch(console.error), 1200);
  const topo = $('#topo');
  let rolado = null;
  const aoRolar = () => { const r = scrollY > 6; if (r !== rolado) topo.toggleAttribute('data-rolado', (rolado = r)); };
  addEventListener('scroll', aoRolar, { passive: true });
  requestAnimationFrame(aoRolar); // ler scrollY já na montagem forçava um layout síncrono no meio do script
  instalarChipCronometro();
  instalarTeclado();
}
// RNCWEB
