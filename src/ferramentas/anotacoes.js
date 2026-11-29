// Bloco de anotações: lista + editor com salvamento automático. RNCWEB
import { html, bruto, $, delegar } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { todos, salvar, remover } from '../nucleo/banco.js';
import { confirmar } from '../nucleo/interface.js';
import { debounce, formatarData, idAleatorio, normalizar } from '../nucleo/util.js';
import { nomeDisciplina } from '../conteudo/catalogo.js';

export default async function montar(caixa) {
  let notas = (await todos('anotacoes')).sort((a, b) => b.atualizadaEm - a.atualizadaEm);
  let atual = notas[0] ?? null;
  caixa.innerHTML = html`
    <div class="anotacoes">
      <aside class="lista-notas">
        <div class="acoes"><button class="botao botao-primario botao-pequeno" data-acao="nova">${bruto(icone('mais'))}Nova anotação</button></div>
        <input class="entrada" type="search" data-busca placeholder="Buscar nas anotações" aria-label="Buscar nas anotações">
        <ul data-lista class="lista-simples"></ul>
      </aside>
      <section class="editor-nota" data-editor></section>
    </div>`;
  const pintarLista = () => {
    const termo = normalizar($('[data-busca]', caixa).value);
    const lista = notas.filter((n) => !termo || normalizar(`${n.titulo} ${n.texto}`).includes(termo));
    $('[data-lista]', caixa).innerHTML = lista.length ? html`${lista.map((n) => html`<li><button class="linha-item ${n.id === atual?.id ? 'ativa' : ''}" data-acao="abrir" data-id="${n.id}" style="width:100%;text-align:left"><span class="linha-item-texto"><strong>${n.titulo || 'Sem título'}</strong><small>${n.disciplina ? `${nomeDisciplina(n.disciplina)} · ` : ''}${formatarData(n.atualizadaEm, { curta: true, hora: true })}</small></span></button></li>`)}` : html`<li class="secao-intro">Nenhuma anotação ainda.</li>`;
  };
  const salvarAtual = debounce(async () => {
    if (!atual) return;
    atual.titulo = $('[data-titulo]', caixa).value;
    atual.texto = $('[data-texto]', caixa).value;
    atual.atualizadaEm = Date.now();
    await salvar('anotacoes', atual);
    $('[data-status]', caixa).textContent = `Salvo às ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
    pintarLista();
  }, 600);
  const pintarEditor = () => {
    $('[data-editor]', caixa).innerHTML = atual ? html`
      <input class="entrada titulo-nota" data-titulo value="${atual.titulo}" placeholder="Título" aria-label="Título da anotação">
      <textarea class="area-texto" data-texto rows="18" placeholder="Escreva com suas palavras…" aria-label="Texto da anotação">${atual.texto}</textarea>
      <div class="acoes"><span class="rotulo" data-status>Salva automaticamente.</span>${atual.refId ? html`<a class="link-seta" href="#/aula/${atual.refId}">Ir para a aula ${bruto(icone('seta-direita'))}</a>` : ''}<button class="botao botao-pequeno botao-perigo" data-acao="excluir" style="margin-left:auto">${bruto(icone('lixeira'))}Excluir</button></div>`
      : html`<div class="vazio">${bruto(icone('nota'))}<strong>Crie sua primeira anotação.</strong><p>Anotações feitas dentro das aulas também aparecem aqui.</p></div>`;
  };
  caixa.addEventListener('input', (e) => {
    if (e.target.matches('[data-busca]')) pintarLista();
    if (e.target.matches('[data-titulo], [data-texto]')) salvarAtual();
  });
  const soltar = delegar(caixa, 'click', {
    nova: async () => {
      atual = { id: idAleatorio('nota-'), titulo: '', texto: '', criadaEm: Date.now(), atualizadaEm: Date.now() };
      notas.unshift(atual);
      await salvar('anotacoes', atual);
      pintarLista(); pintarEditor();
      $('[data-titulo]', caixa).focus();
    },
    abrir: (_, b) => { atual = notas.find((n) => n.id === b.dataset.id); pintarLista(); pintarEditor(); },
    excluir: async () => {
      if (!atual || !await confirmar('Excluir anotação?', 'Esta ação não pode ser desfeita.', { rotulo: 'Excluir', perigo: true })) return;
      await remover('anotacoes', atual.id);
      notas = notas.filter((n) => n.id !== atual.id);
      atual = notas[0] ?? null;
      pintarLista(); pintarEditor();
    }
  });
  pintarLista();
  pintarEditor();
  return () => { soltar(); salvarAtual(); };
}
