import { escapar } from './html.js';
import { icone } from './icones.js';

const ICONE_AVISO = { info: 'info', sucesso: 'check', erro: 'alerta', conquista: 'medalha' };

export function avisar(mensagem, { tipo = 'info', duracao = 4200, acao } = {}) {
  const pilha = document.getElementById('avisos');
  if (!pilha) return;
  const el = document.createElement('div');
  el.className = 'aviso';
  el.dataset.tipo = tipo;
  el.innerHTML = `${icone(ICONE_AVISO[tipo] ?? 'info')}<span>${escapar(mensagem)}</span>`;
  if (acao) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = acao.rotulo;
    b.onclick = () => { acao.fn(); fechar(); };
    el.append(b);
  }
  pilha.append(el);
  let t = setTimeout(fechar, duracao);
  el.addEventListener('pointerenter', () => clearTimeout(t));
  el.addEventListener('pointerleave', () => { t = setTimeout(fechar, 1600); });
  function fechar() {
    el.classList.add('saindo');
    el.addEventListener('animationend', () => el.remove(), { once: true });
    setTimeout(() => el.remove(), 400);
  }
}

// <dialog> nativo: foco preso, Esc e leitor de tela de graça
export function abrirDialogo({ titulo, corpo, acoes = [], largura, aoMontar, classe = '' }) {
  return new Promise((resolver) => {
    const d = document.createElement('dialog');
    d.className = `dialogo ${classe}`;
    if (largura) d.style.width = `min(${largura}px, calc(100vw - 24px))`;
    d.setAttribute('aria-labelledby', 'dialogo-titulo');
    d.innerHTML = `
      <div class="dialogo-cabecalho">
        <h2 id="dialogo-titulo">${escapar(titulo)}</h2>
        <button type="button" class="botao botao-fantasma botao-icone" data-fechar aria-label="Fechar">${icone('x')}</button>
      </div>
      <form method="dialog" class="dialogo-form">
        <div class="dialogo-corpo">${corpo}</div>
        ${acoes.length ? `<div class="dialogo-rodape">${acoes.map((a, i) => `<button class="botao ${a.classe ?? ''}" value="${escapar(a.valor ?? i)}" ${a.tipo === 'cancelar' ? 'formnovalidate' : ''}>${a.icone ? icone(a.icone) : ''}${escapar(a.rotulo)}</button>`).join('')}</div>` : ''}
      </form>`;
    document.body.append(d);
    const form = d.querySelector('form');
    d.querySelector('[data-fechar]').onclick = () => d.close('');
    d.addEventListener('close', () => {
      const valor = d.returnValue;
      const dados = Object.fromEntries(new FormData(form));
      d.remove();
      resolver({ valor, dados });
    });
    d.addEventListener('click', (e) => { if (e.target === d) d.close(''); });
    d.showModal();
    aoMontar?.(d);
  });
}

export async function confirmar(titulo, texto, { rotulo = 'Confirmar', perigo = false } = {}) {
  const { valor } = await abrirDialogo({
    titulo,
    corpo: `<p style="color:var(--texto-2)">${escapar(texto)}</p>`,
    acoes: [
      { rotulo: 'Cancelar', valor: 'nao', tipo: 'cancelar', classe: 'botao-fantasma' },
      { rotulo, valor: 'sim', classe: perigo ? 'botao-perigo' : 'botao-primario' }
    ]
  });
  return valor === 'sim';
}

// menu flutuante ancorado num botão; fecha com Esc, clique fora ou ao escolher
export function abrirMenu(ancora, conteudoHtml, { aoMontar } = {}) {
  fecharMenus();
  const menu = document.createElement('div');
  menu.className = 'menu-flutuante';
  menu.setAttribute('role', 'menu');
  menu.innerHTML = conteudoHtml;
  document.body.append(menu);
  const r = ancora.getBoundingClientRect();
  const largura = menu.offsetWidth;
  const esquerda = Math.min(Math.max(12, r.right - largura), innerWidth - largura - 12);
  menu.style.left = `${esquerda}px`;
  const altura = menu.offsetHeight;
  const topo = r.bottom + 8 + altura > innerHeight ? Math.max(12, r.top - altura - 8) : r.bottom + 8;
  menu.style.top = `${topo}px`;
  ancora.setAttribute('aria-expanded', 'true');
  const fechar = () => {
    menu.remove();
    ancora.setAttribute('aria-expanded', 'false');
    document.removeEventListener('pointerdown', fora, true);
    document.removeEventListener('keydown', tecla);
  };
  const fora = (e) => { if (!menu.contains(e.target) && !ancora.contains(e.target)) fechar(); };
  const tecla = (e) => { if (e.key === 'Escape') { fechar(); ancora.focus(); } };
  document.addEventListener('pointerdown', fora, true);
  document.addEventListener('keydown', tecla);
  menu.addEventListener('click', (e) => { if (e.target.closest('a, button')) setTimeout(fechar, 0); });
  menu.fechar = fechar;
  menu.querySelector('a, button')?.focus({ preventScroll: true });
  aoMontar?.(menu);
  return menu;
}

export function fecharMenus() {
  document.querySelectorAll('.menu-flutuante').forEach((m) => m.fechar?.() ?? m.remove());
}
// RNCWEB
