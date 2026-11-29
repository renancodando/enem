import '../estilos/paginas.css';
import '../estilos/leitor.css';
import '../estilos/redacao.css';
import { html, bruto, $, $$, delegar, escapar } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { inline } from '../nucleo/marcacao.js';
import { abrirDialogo, avisar, confirmar } from '../nucleo/interface.js';
import { navegar } from '../nucleo/roteador.js';
import { debounce, formatarData, formatarRelogio, normalizar } from '../nucleo/util.js';
import { FONTE_INEP } from '../conteudo/catalogo.js';
import { TEMAS, EIXOS } from '../conteudo/redacao/temas.js';
import { iniciarCronometro } from '../servicos/cronometro.js';
import {
  analisarRedacao, salvarRascunho, finalizarRedacao, listarRedacoes, obterRedacao, excluirRedacao,
  LIMITACOES, NIVEIS_COMPETENCIA, NOMES_COMPETENCIAS, LINHAS_FOLHA, estimarLinhas
} from '../servicos/redacao.js';
import { graficoLinhas } from '../componentes/graficos.js';

const ABAS = [['', 'Visão geral'], ['temas', 'Temas'], ['escrever', 'Escrever'], ['minhas', 'Minhas redações'], ['repertorio', 'Repertório'], ['modelos', 'Modelos comentados'], ['exercicios', 'Exercícios'], ['competencias', 'Competências e nota zero']];

const NOTA_ZERO = [
  'Fuga total ao tema proposto.',
  'Não obediência à estrutura dissertativo-argumentativa (por exemplo, escrever poema, narração ou carta).',
  'Texto com até 7 linhas escritas (texto insuficiente). Linhas copiadas dos textos motivadores não contam.',
  'Impropérios, desenhos e outras formas propositais de anulação.',
  'Parte do texto deliberadamente desconectada do tema.',
  'Texto predominante ou integralmente em língua estrangeira.',
  'Folha de redação em branco, mesmo que haja texto no rascunho.',
  'Nome, assinatura, rubrica ou outra forma de identificação no espaço do texto.'
];

const temaPorId = (id) => TEMAS.find((t) => t.id === id);

function cabecalho(aba) {
  return html`
    <header class="cabecalho-pagina">
      <div>
        <p class="sobretitulo">Central de Redação</p>
        <h1>Escreva, revise e <em>evolua</em></h1>
        <p>Escola de redação completa: temas oficiais e autorais, repertório, modelos comentados e um editor que salva sozinho e aponta o que dá para verificar automaticamente — sem fingir que é corretor humano.</p>
      </div>
      <a class="botao botao-primario" href="#/redacao/escrever">${bruto(icone('lapis'))}Escrever agora</a>
    </header>
    <nav class="abas" aria-label="Seções da redação">${ABAS.map(([id, rotulo]) => html`<a href="#/redacao${id ? `/${id}` : ''}" aria-current="${id === aba ? 'page' : 'false'}">${rotulo}</a>`)}</nav>`;
}

async function visaoGeral() {
  const redacoes = (await listarRedacoes()).filter((r) => r.status === 'finalizada').sort((a, b) => a.finalizadaEm - b.finalizadaEm);
  const rascunhos = (await listarRedacoes()).filter((r) => r.status === 'rascunho');
  const auto = redacoes.filter((r) => r.autoavaliacao);
  return html`
    <div class="kpis">
      <div class="kpi" data-tom="ciano"><span>Redações finalizadas</span><strong>${redacoes.length}</strong></div>
      <div class="kpi"><span>Rascunhos</span><strong>${rascunhos.length}</strong></div>
      <div class="kpi"><span>Média de palavras</span><strong>${redacoes.length ? Math.round(redacoes.reduce((s, r) => s + r.analise.palavras, 0) / redacoes.length) : '—'}</strong></div>
      <div class="kpi" data-tom="laranja"><span>Última autoavaliação</span><strong>${auto.length ? Object.values(auto.at(-1).autoavaliacao).reduce((s, v) => s + v, 0) : '—'}</strong><small>soma das 5 competências, segundo você</small></div>
    </div>
    ${auto.length >= 1 ? html`<section class="cartao secao"><h2 class="rotulo">Evolução da sua autoavaliação e da coesão</h2>${bruto(graficoLinhas({
      titulo: 'Autoavaliação total por redação',
      rotulos: auto.map((r) => formatarData(r.finalizadaEm, { curta: true })),
      series: [{ nome: 'Autoavaliação (0–1000)', valores: auto.map((r) => Object.values(r.autoavaliacao).reduce((s, v) => s + v, 0)) }, { nome: 'Conectivos distintos × 40', valores: auto.map((r) => r.analise.totalConectivosDistintos * 40) }],
      maximo: 1000
    }))}<p class="secao-intro">A autoavaliação é a sua leitura do próprio texto guiada pelos descritores das competências. Não é nota oficial.</p></section>` : ''}
    ${rascunhos.length ? html`<section class="secao"><div class="titulo-secao"><h2>Continue de onde parou</h2></div>${rascunhos.map((r) => html`<a class="linha-item" href="#/redacao/escrever/${r.id}">${bruto(icone('lapis'))}<span class="linha-item-texto"><strong>${r.temaTitulo ?? 'Tema livre'}</strong><small>${estimarLinhas(r.texto ?? '')} linhas · editado ${formatarData(r.atualizadaEm, { curta: true, hora: true })}</small></span><span class="etiqueta etiqueta-laranja">Rascunho</span></a>`)}</section>` : ''}
    <div class="grade-cartoes">
      <a class="cartao-item" href="#/redacao/temas">${bruto(icone('documento', 'ic-grande'))}<h3>${TEMAS.length} temas</h3><p>${TEMAS.filter((t) => t.oficial).length} oficiais (1998–2026) e ${TEMAS.filter((t) => !t.oficial).length} autorais com textos motivadores.</p></a>
      <a class="cartao-item" href="#/redacao/competencias">${bruto(icone('medalha', 'ic-grande'))}<h3>As 5 competências</h3><p>O que cada uma avalia e o que leva à nota zero.</p></a>
      <a class="cartao-item" href="#/redacao/repertorio">${bruto(icone('livros', 'ic-grande'))}<h3>Repertório por eixo</h3><p>Leis, filósofos, sociólogos, obras e conceitos com dica de uso.</p></a>
      <a class="cartao-item" href="#/redacao/exercicios">${bruto(icone('alvo', 'ic-grande'))}<h3>Exercícios de argumentação</h3><p>Tese, conectivos e proposta de intervenção completa.</p></a>
      <a class="cartao-item" href="#/aulas?disciplina=redacao">${bruto(icone('play-circulo', 'ic-grande'))}<h3>Aulas de redação</h3><p>Do texto dissertativo-argumentativo à proposta nota máxima.</p></a>
    </div>`;
}

function listaTemas(consulta) {
  const filtro = consulta.get('tipo') ?? '';
  return html`
    <div class="barra-filtros" role="search">
      <label class="campo campo-busca"><span>Buscar tema</span><input class="entrada" type="search" data-busca-tema placeholder="Ex.: saúde, internet, mulher"></label>
      <label class="campo"><span>Origem</span><select class="selecao" data-tipo-tema><option value="">Todos</option><option value="oficial" ${filtro === 'oficial' ? 'selected' : ''}>Oficiais do Enem</option><option value="autoral" ${filtro === 'autoral' ? 'selected' : ''}>Autorais</option></select></label>
      <label class="campo"><span>Eixo</span><select class="selecao" data-eixo-tema><option value="">Todos</option>${Object.entries(EIXOS).map(([k, v]) => html`<option value="${k}">${v}</option>`)}</select></label>
    </div>
    <p class="nota-honesta">${bruto(icone('info'))}<span>Temas oficiais trazem só o título divulgado publicamente; a proposta completa com textos motivadores está no <a class="link-seta" href="${FONTE_INEP.provas}" target="_blank" rel="noopener noreferrer">acervo de provas do Inep</a> (os textos têm direitos de terceiros). Temas autorais têm textos motivadores escritos aqui.</span></p>
    <div class="lista-simples" data-lista-temas></div>`;
}

function linhasTemas(lista) {
  return lista.map((t) => html`
    <article class="linha-item">
      ${bruto(icone(t.oficial ? 'bandeira' : 'lapis'))}
      <span class="linha-item-texto"><strong style="white-space:normal">${t.titulo}</strong><small>${t.oficial ? `Enem ${t.ano} · ${t.aplicacao}` : 'Tema autoral'} · ${EIXOS[t.eixo] ?? ''}</small></span>
      ${t.oficial ? html`<span class="etiqueta">Oficial</span>` : html`<span class="etiqueta etiqueta-neutra">Autoral</span>`}
      <a class="botao botao-pequeno botao-primario" href="#/redacao/escrever?tema=${t.id}">Escrever</a>
    </article>`);
}

function folhaHtml(tema, redacao) {
  return html`
    <div class="editor-redacao">
      <section class="proposta-redacao cartao">
        <p class="rotulo">${tema ? (tema.oficial ? `Tema oficial — Enem ${tema.ano}` : 'Tema autoral') : 'Tema livre'}</p>
        <h2>${tema?.titulo ?? 'Escolha um tema ou escreva sobre um tema livre'}</h2>
        ${tema?.motivadores ? html`<details open><summary>Textos motivadores</summary><ol class="motivadores">${tema.motivadores.map((m) => html`<li>${m}</li>`)}</ol></details>` : ''}
        ${tema?.oficial ? html`<p class="secao-intro">Os textos motivadores oficiais estão na prova publicada pelo Inep. <a class="link-seta" href="${FONTE_INEP.provas}" target="_blank" rel="noopener noreferrer">Abrir acervo</a></p>` : ''}
        ${!tema ? html`<label class="campo"><span>Escolher tema</span><select class="selecao" data-escolher-tema><option value="">Tema livre</option>${TEMAS.map((t) => html`<option value="${t.id}">${t.oficial ? `${t.ano} — ` : 'Autoral — '}${t.titulo}</option>`)}</select></label>` : ''}
        <p class="secao-intro">Proposta no formato Enem: texto dissertativo-argumentativo em modalidade escrita formal, com proposta de intervenção que respeite os direitos humanos, em até 30 linhas.</p>
      </section>
      <div class="folha-e-painel">
        <div class="folha">
          <div class="folha-numeros" aria-hidden="true">${Array.from({ length: LINHAS_FOLHA }, (_, i) => html`<span>${i + 1}</span>`)}</div>
          <label class="visualmente-oculto" for="texto-redacao">Texto da redação</label>
          <textarea id="texto-redacao" class="folha-texto" spellcheck="true" lang="pt-BR" placeholder="Comece pela introdução: apresente o tema e a sua tese…">${redacao?.texto ?? ''}</textarea>
        </div>
        <aside class="painel-redacao">
          <div class="relogio-redacao"><span data-relogio-red>--:--</span><button type="button" class="botao botao-pequeno botao-fantasma" data-acao="relogio">${bruto(icone('relogio'))}<span>Cronômetro de 60 min</span></button></div>
          <dl class="metricas-redacao">
            <div><dt>Linhas (estimativa)</dt><dd data-m="linhas">0/30</dd></div>
            <div><dt>Palavras</dt><dd data-m="palavras">0</dd></div>
            <div><dt>Parágrafos</dt><dd data-m="paragrafos">0</dd></div>
            <div><dt>Conectivos distintos</dt><dd data-m="conectivos">0</dd></div>
          </dl>
          <p class="rotulo" data-salvo>${redacao ? `Rascunho salvo em ${formatarData(redacao.atualizadaEm, { curta: true, hora: true })}` : 'Salva automaticamente enquanto você escreve.'}</p>
          <button type="button" class="botao" data-acao="verificar">${bruto(icone('olho'))}Verificar aspectos automáticos</button>
          <button type="button" class="botao botao-primario" data-acao="finalizar">${bruto(icone('check'))}Finalizar e autoavaliar</button>
          <div data-analise></div>
        </aside>
      </div>
    </div>`;
}

function analiseHtml(a) {
  const itensProposta = [['agente', 'Agente'], ['acao', 'Ação'], ['meio', 'Meio/modo'], ['finalidade', 'Finalidade'], ['detalhamento', 'Detalhamento']];
  return html`
    <div class="analise">
      <p class="rotulo">Aspectos verificáveis automaticamente</p>
      ${a.alertas.length ? html`<ul class="alertas-redacao">${a.alertas.map((al) => html`<li data-nivel="${al.nivel}">${al.texto}</li>`)}</ul>` : html`<p class="retorno-certo">${bruto(icone('check'))}Nenhum alerta nos aspectos que conseguimos verificar.</p>`}
      <p class="rotulo">Elementos da proposta (último parágrafo)</p>
      <ul class="elementos-proposta">${itensProposta.map(([k, r]) => html`<li data-ok="${a.proposta[k].length > 0}">${bruto(icone(a.proposta[k].length ? 'check' : 'x'))}${r}${a.proposta[k].length ? html` <small>(${a.proposta[k].slice(0, 2).join(', ')})</small>` : ''}</li>`)}</ul>
      <details><summary class="rotulo">O que esta análise NÃO faz</summary><ul class="lista-aula" style="font-size:.84rem;color:var(--texto-2)">${LIMITACOES.map((l) => html`<li>${l}</li>`)}</ul></details>
    </div>`;
}

async function editor(alvo, consulta, idRascunho) {
  let redacao = idRascunho ? await obterRedacao(idRascunho) : null;
  if (redacao?.status === 'finalizada') return navegar(`redacao/minhas/${redacao.id}`);
  let tema = temaPorId(consulta.get('tema') ?? redacao?.temaId ?? '');
  const caixa = $('[data-conteudo-aba]', alvo);
  caixa.innerHTML = folhaHtml(tema, redacao);
  const area = $('#texto-redacao', caixa);
  const pararCronometro = iniciarCronometro({ tipo: 'redacao', disciplina: 'redacao', area: 'redacao', titulo: 'Redação' });
  let tempoInicio = performance.now();
  let contagem = null;
  let fimContagem = 0;

  const atualizarMetricas = () => {
    const a = analisarRedacao(area.value, { tema: tema?.titulo ?? '' });
    $('[data-m="linhas"]', caixa).textContent = `${a.linhas}/${LINHAS_FOLHA}`;
    $('[data-m="linhas"]', caixa).dataset.alerta = a.linhas > LINHAS_FOLHA || (a.linhas > 0 && a.linhas < 8) ? 'sim' : 'nao';
    $('[data-m="palavras"]', caixa).textContent = a.palavras;
    $('[data-m="paragrafos"]', caixa).textContent = a.paragrafos;
    $('[data-m="conectivos"]', caixa).textContent = a.totalConectivosDistintos;
    return a;
  };
  const salvarJa = debounce(async () => {
    if (!area.value.trim()) return;
    redacao = await salvarRascunho({ ...(redacao ?? {}), texto: area.value, temaId: tema?.id ?? null, temaTitulo: tema?.titulo ?? null, tempoMs: (redacao?.tempoMs ?? 0) + (performance.now() - tempoInicio) });
    tempoInicio = performance.now();
    $('[data-salvo]', caixa).textContent = `Rascunho salvo às ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
    if (!idRascunho) { idRascunho = redacao.id; history.replaceState(null, '', `#/redacao/escrever/${redacao.id}`); }
  }, 800);
  area.addEventListener('input', () => { atualizarMetricas(); salvarJa(); });
  area.addEventListener('scroll', () => { $('.folha-numeros', caixa).style.transform = `translateY(${-area.scrollTop}px)`; });
  $('[data-escolher-tema]', caixa)?.addEventListener('change', async (e) => {
    const novo = temaPorId(e.target.value);
    if (!novo) return;
    salvarJa.cancelar();
    // troca de tema remonta a página pela rota, assim o cronômetro e os ouvintes antigos são limpos pelo roteador
    if (area.value.trim()) {
      redacao = await salvarRascunho({ ...(redacao ?? {}), texto: area.value, temaId: novo.id, temaTitulo: novo.titulo });
      navegar(`redacao/escrever/${redacao.id}`);
    } else navegar(`redacao/escrever?tema=${novo.id}`);
  });
  atualizarMetricas();

  const soltar = delegar(caixa, 'click', {
    verificar: () => { $('[data-analise]', caixa).innerHTML = analiseHtml(analisarRedacao(area.value, { tema: tema?.titulo ?? '', motivadores: tema?.motivadores ?? [] })); },
    relogio: (_, b) => {
      if (contagem) { clearInterval(contagem); contagem = null; b.lastChild.textContent = 'Cronômetro de 60 min'; $('[data-relogio-red]', caixa).textContent = '--:--'; return; }
      fimContagem = Date.now() + 60 * 60_000;
      b.lastChild.textContent = 'Parar cronômetro';
      contagem = setInterval(() => {
        const resta = fimContagem - Date.now();
        $('[data-relogio-red]', caixa).textContent = formatarRelogio(resta);
        if (resta <= 0) { clearInterval(contagem); contagem = null; avisar('Seus 60 minutos acabaram. Na prova, reserve tempo para passar a limpo.'); }
      }, 1000);
    },
    finalizar: async () => {
      const a = analisarRedacao(area.value, { tema: tema?.titulo ?? '', motivadores: tema?.motivadores ?? [] });
      if (a.palavras < 20) { avisar('Escreva o texto antes de finalizar.', { tipo: 'erro' }); return; }
      const { valor, dados } = await abrirDialogo({
        titulo: 'Autoavaliação guiada',
        largura: 720,
        corpo: html`
          <p class="nota-honesta">${bruto(icone('info'))}<span>Releia seu texto e escolha, para cada competência, o descritor que melhor o representa. Isso é <strong>você avaliando seu próprio texto</strong> — não é a nota do Enem e não substitui correção humana.</span></p>
          ${[1, 2, 3, 4, 5].map((c) => html`
            <fieldset class="competencia-auto"><legend>Competência ${c} — ${NOMES_COMPETENCIAS[c]}</legend>
              ${NIVEIS_COMPETENCIA[c].map((desc, n) => html`<label class="opcao"><input type="radio" name="c${c}" value="${n * 40}" ${n === 3 ? 'checked' : ''}><span><strong>${n * 40}</strong> — ${desc}</span></label>`).reverse()}
            </fieldset>`)}`.toString(),
        acoes: [{ rotulo: 'Voltar ao texto', valor: 'n', tipo: 'cancelar', classe: 'botao-fantasma' }, { rotulo: 'Salvar redação', valor: 's', classe: 'botao-primario' }]
      });
      if (valor !== 's') return;
      salvarJa.cancelar();
      const base = redacao ?? await salvarRascunho({ texto: area.value, temaId: tema?.id ?? null, temaTitulo: tema?.titulo ?? null });
      const final = await finalizarRedacao({ ...base, texto: area.value, temaId: tema?.id ?? null, temaTitulo: tema?.titulo ?? null }, a, Object.fromEntries([1, 2, 3, 4, 5].map((c) => [`c${c}`, Number(dados[`c${c}`])])));
      avisar('Redação salva no seu histórico.', { tipo: 'sucesso' });
      navegar(`redacao/minhas/${final.id}`);
    }
  });

  function limparEditor() { soltar(); pararCronometro(); clearInterval(contagem); salvarJa.cancelar?.(); }
  return () => { if (area.value.trim()) salvarJa(); limparEditor(); };
}

async function minhas(id) {
  const lista = await listarRedacoes();
  if (id) {
    const r = lista.find((x) => x.id === id);
    if (!r) return html`<div class="vazio"><strong>Redação não encontrada.</strong></div>`;
    const soma = r.autoavaliacao ? Object.values(r.autoavaliacao).reduce((s, v) => s + v, 0) : null;
    return html`
      <div class="duas-colunas">
        <article class="cartao secao"><p class="rotulo">${r.temaTitulo ?? 'Tema livre'} · ${formatarData(r.finalizadaEm ?? r.atualizadaEm, { hora: true })}</p>
          <div class="texto-redacao-final">${r.texto.split(/\n+/).filter(Boolean).map((p) => html`<p>${p}</p>`)}</div>
          <div class="acoes"><a class="botao botao-pequeno" href="#/redacao/minhas">${bruto(icone('seta-esquerda'))}Voltar</a><button class="botao botao-pequeno botao-perigo" data-acao="excluir" data-id="${r.id}">${bruto(icone('lixeira'))}Excluir</button></div>
        </article>
        <aside class="secao">
          ${r.autoavaliacao ? html`<div class="cartao secao"><p class="rotulo">Sua autoavaliação (não é nota oficial)</p>
            <ul class="lista-simples">${[1, 2, 3, 4, 5].map((c) => html`<li style="display:flex;justify-content:space-between;gap:10px"><span>C${c} · ${NOMES_COMPETENCIAS[c]}</span><strong>${r.autoavaliacao[`c${c}`]}</strong></li>`)}</ul>
            <p style="display:flex;justify-content:space-between"><span>Soma</span><strong>${soma}/1000</strong></p></div>` : ''}
          ${r.analise ? html`<div class="cartao">${analiseHtml(r.analise)}</div>` : ''}
        </aside>
      </div>`;
  }
  if (!lista.length) return html`<div class="vazio">${bruto(icone('lapis'))}<strong>Nenhuma redação ainda.</strong><a class="botao botao-primario" href="#/redacao/escrever">Escrever a primeira</a></div>`;
  return html`<div class="lista-simples">${lista.map((r) => html`
    <a class="linha-item" href="#/redacao/${r.status === 'finalizada' ? 'minhas' : 'escrever'}/${r.id}">${bruto(icone(r.status === 'finalizada' ? 'documento' : 'lapis'))}
      <span class="linha-item-texto"><strong>${r.temaTitulo ?? 'Tema livre'}</strong><small>${estimarLinhas(r.texto ?? '')} linhas · ${formatarData(r.atualizadaEm, { curta: true, hora: true })}${r.autoavaliacao ? ` · autoavaliação ${Object.values(r.autoavaliacao).reduce((s, v) => s + v, 0)}` : ''}</small></span>
      <span class="etiqueta ${r.status === 'finalizada' ? 'etiqueta-verde' : 'etiqueta-laranja'}">${r.status === 'finalizada' ? 'Finalizada' : 'Rascunho'}</span></a>`)}</div>`;
}

async function repertorio() {
  const [{ default: lista, TIPOS_REPERTORIO }] = await Promise.all([import('../conteudo/redacao/repertorio.js')]);
  return html`
    <div class="barra-filtros"><label class="campo"><span>Eixo</span><select class="selecao" data-eixo-rep><option value="">Todos</option>${Object.entries(EIXOS).map(([k, v]) => html`<option value="${k}">${v}</option>`)}</select></label>
      <label class="campo"><span>Tipo</span><select class="selecao" data-tipo-rep><option value="">Todos</option>${Object.entries(TIPOS_REPERTORIO).map(([k, v]) => html`<option value="${k}">${v}</option>`)}</select></label></div>
    <p class="nota-honesta">${bruto(icone('lampada'))}<span>Repertório bom é repertório <strong>usado</strong>: apresente, explique a relação com o tema e tire uma conclusão dele. Citar por citar (“encaixe”) não ajuda na Competência 2.</span></p>
    <div class="grade-cartoes-largos" data-lista-rep>${lista.map((r) => html`
      <article class="cartao-item" data-eixos="${r.eixos.join(' ')}" data-tipo="${r.tipo}">
        <span class="etiqueta etiqueta-neutra" style="justify-self:start">${TIPOS_REPERTORIO[r.tipo]}</span>
        <h3>${r.titulo}</h3><p>${r.texto}</p><p style="color:var(--ciano-claro)"><strong>Como usar:</strong> ${r.uso}</p>
        <div class="cartao-item-rodape">${r.eixos.map((e) => html`<span>#${EIXOS[e]}</span>`)}</div>
      </article>`)}</div>`;
}

async function modelos() {
  const { default: lista } = await import('../conteudo/redacao/modelos.js');
  return html`${lista.map((m) => html`
    <article class="cartao secao modelo-redacao">
      <p class="rotulo">Tema: ${m.tema}</p>
      <p class="nota-honesta">${bruto(icone('info'))}<span>${m.observacao}</span></p>
      ${m.paragrafos.map((p, i) => html`<div class="paragrafo-modelo"><p class="texto-modelo"><span class="numero-paragrafo">§${i + 1}</span>${p.texto}</p><aside class="comentario-modelo">${bruto(inline(p.comentario))}</aside></div>`)}
    </article>`)}`;
}

function exercicios() {
  return html`
    <section class="cartao secao" data-exercicio-proposta>
      <h2>Monte uma proposta de intervenção completa</h2>
      <p class="secao-intro">Tema: <strong>O combate à desinformação nas redes sociais no Brasil</strong>. Preencha os cinco elementos; a frase vai se montando abaixo e o verificador aponta o que falta.</p>
      <div class="grade-filtros">
        <label class="campo"><span>Agente (quem?)</span><input class="entrada" data-el="agente" placeholder="Ex.: o Ministério da Educação"></label>
        <label class="campo"><span>Ação (o quê?)</span><input class="entrada" data-el="acao" placeholder="Ex.: incluir educação midiática no currículo"></label>
        <label class="campo"><span>Meio/modo (como?)</span><input class="entrada" data-el="meio" placeholder="Ex.: por meio de oficinas de checagem"></label>
        <label class="campo"><span>Finalidade (para quê?)</span><input class="entrada" data-el="finalidade" placeholder="Ex.: a fim de formar leitores críticos"></label>
        <label class="campo"><span>Detalhamento</span><input class="entrada" data-el="detalhamento" placeholder="Ex.: ministradas por jornalistas parceiros"></label>
      </div>
      <blockquote class="proposta-montada" data-proposta-montada>Preencha os campos…</blockquote>
      <p data-proposta-retorno class="secao-intro"></p>
    </section>
    <section class="cartao secao" data-exercicio-tese>
      <h2>Qual é a tese?</h2>
      <p class="texto-modelo">“A Constituição Federal garante a todos o direito ao lazer. No entanto, o acesso ao cinema no Brasil ainda é restrito, sobretudo nas periferias e no interior. Tal situação decorre da concentração das salas em shoppings de grandes centros e do alto preço dos ingressos.”</p>
      <div class="exercicio-opcoes">${[
        ['A Constituição Federal garante a todos o direito ao lazer.', false, 'Isso é contextualização com repertório, não a tese.'],
        ['O acesso ao cinema é restrito por causa da concentração das salas e do preço dos ingressos.', true, 'Isso! A tese é o ponto de vista defendido, com as causas que serão desenvolvidas.'],
        ['O cinema é uma forma de lazer muito importante.', false, 'Não aparece no trecho e é genérico demais para ser tese.']
      ].map(([t, ok, fb], i) => html`<label class="opcao"><input type="radio" name="tese" value="${i}" data-ok="${ok}" data-fb="${fb}"><span>${t}</span></label>`)}</div>
      <p data-tese-retorno class="secao-intro"></p>
    </section>
    <section class="cartao secao" data-exercicio-conectivos>
      <h2>Escolha o conectivo certo</h2>
      ${[
        ['A lei existe. ___, ela não é cumprida em muitas cidades.', ['Portanto', 'Contudo', 'Além disso'], 1, 'Há oposição entre a existência da lei e o descumprimento: “Contudo”.'],
        ['O desmatamento altera o regime de chuvas, ___ a vegetação participa da evapotranspiração.', ['visto que', 'embora', 'em suma'], 0, 'A segunda oração explica a causa: “visto que”.'],
        ['___, é necessário que o Estado amplie a fiscalização.', ['Em contrapartida', 'Diante do exposto', 'Ainda que'], 1, 'Abre a conclusão retomando a discussão: “Diante do exposto”.']
      ].map(([frase, ops, certa, exp], i) => html`
        <div class="bloco-tema" data-conectivo="${i}" data-certa="${certa}" data-exp="${exp}">
          <p>${frase}</p>
          <div class="acoes">${ops.map((o, j) => html`<button type="button" class="botao botao-pequeno" data-acao="conectivo" data-j="${j}">${o}</button>`)}</div>
          <p class="secao-intro" data-ret></p>
        </div>`)}
    </section>`;
}

function competencias() {
  return html`
    <div class="lista-simples">
      ${[1, 2, 3, 4, 5].map((c) => html`
        <details class="cartao" ${c === 1 ? 'open' : ''}>
          <summary style="cursor:pointer;font-weight:600">Competência ${c} — ${NOMES_COMPETENCIAS[c]}</summary>
          <ol class="niveis" reversed>${[...NIVEIS_COMPETENCIA[c]].reverse().map((d, i) => html`<li><strong>${(5 - i) * 40} pontos</strong> — ${d}</li>`)}</ol>
        </details>`)}
    </div>
    <section class="cartao secao">
      <h2>Situações que levam à nota zero</h2>
      <ul class="lista-aula">${NOTA_ZERO.map((n) => html`<li>${n}</li>`)}</ul>
      <p class="nota-honesta">${bruto(icone('info'))}<span>Desrespeitar os direitos humanos na proposta de intervenção resulta em nota zero na Competência 5. Resumo baseado na Cartilha do Participante publicada pelo Inep; confira sempre a edição do seu ano em <a class="link-seta" href="${FONTE_INEP.cartilha}" target="_blank" rel="noopener noreferrer">documentos do Enem</a>.</span></p>
    </section>`;
}

export default async function montar(alvo, { params, consulta }) {
  const aba = params.aba ?? '';
  alvo.innerHTML = html`<section class="pagina" data-area="redacao">${cabecalho(aba)}<div data-conteudo-aba></div></section>`;
  const caixa = $('[data-conteudo-aba]', alvo);
  let limpar = null;

  if (aba === 'escrever') limpar = await editor(alvo, consulta, params.id ?? null);
  else if (aba === 'temas') {
    caixa.innerHTML = listaTemas(consulta);
    const desenhar = () => {
      const termo = normalizar($('[data-busca-tema]', caixa).value);
      const tipo = $('[data-tipo-tema]', caixa).value;
      const eixo = $('[data-eixo-tema]', caixa).value;
      const lista = TEMAS.filter((t) => (!tipo || (tipo === 'oficial') === t.oficial) && (!eixo || t.eixo === eixo) && (!termo || normalizar(t.titulo).includes(termo)));
      $('[data-lista-temas]', caixa).innerHTML = lista.length ? linhasTemas(lista) : '<div class="vazio"><strong>Nenhum tema encontrado.</strong></div>';
    };
    caixa.addEventListener('input', desenhar);
    desenhar();
  } else if (aba === 'minhas') {
    caixa.innerHTML = await minhas(params.id);
    limpar = delegar(caixa, 'click', {
      excluir: async (_, b) => {
        if (!await confirmar('Excluir redação?', 'Ela sairá do seu histórico definitivamente.', { rotulo: 'Excluir', perigo: true })) return;
        await excluirRedacao(b.dataset.id);
        navegar('redacao/minhas');
      }
    });
  } else if (aba === 'repertorio') {
    caixa.innerHTML = await repertorio();
    caixa.addEventListener('input', () => {
      const eixo = $('[data-eixo-rep]', caixa).value;
      const tipo = $('[data-tipo-rep]', caixa).value;
      $$('[data-lista-rep] > article', caixa).forEach((el) => { el.hidden = (eixo && !el.dataset.eixos.split(' ').includes(eixo)) || (tipo && el.dataset.tipo !== tipo); });
    });
  } else if (aba === 'modelos') caixa.innerHTML = await modelos();
  else if (aba === 'exercicios') {
    caixa.innerHTML = exercicios();
    const montarProposta = () => {
      const v = Object.fromEntries($$('[data-el]', caixa).map((i) => [i.dataset.el, i.value.trim()]));
      const partes = [v.agente && `${v.agente[0].toUpperCase()}${v.agente.slice(1)} deve`, v.acao, v.detalhamento && `— ${v.detalhamento} —`, v.meio, v.finalidade].filter(Boolean);
      $('[data-proposta-montada]', caixa).textContent = partes.length ? `${partes.join(' ')}.` : 'Preencha os campos…';
      const a = analisarRedacao(`Introdução.\n\nDesenvolvimento.\n\n${partes.join(' ')}.`);
      const faltam = Object.entries(a.proposta).filter(([, l]) => !l.length).map(([k]) => k);
      $('[data-proposta-retorno]', caixa).textContent = faltam.length ? `O verificador ainda não reconhece: ${faltam.join(', ')}. Use expressões como “por meio de”, “a fim de”, “ou seja”.` : 'Todos os cinco elementos foram reconhecidos. Agora releia: a proposta é viável e resolve o problema discutido?';
    };
    caixa.addEventListener('input', (e) => { if (e.target.closest('[data-el]')) montarProposta(); });
    caixa.addEventListener('change', (e) => {
      const r = e.target.closest('input[name="tese"]');
      if (r) $('[data-tese-retorno]', caixa).innerHTML = `${r.dataset.ok === 'true' ? '✅' : '❌'} ${escapar(r.dataset.fb)}`;
    });
    limpar = delegar(caixa, 'click', {
      conectivo: (_, b) => {
        const bloco = b.closest('[data-conectivo]');
        const ok = Number(b.dataset.j) === Number(bloco.dataset.certa);
        $('[data-ret]', bloco).textContent = `${ok ? 'Certo!' : 'Não é esse.'} ${bloco.dataset.exp}`;
        b.classList.toggle('botao-primario', ok);
      }
    });
  } else if (aba === 'competencias') caixa.innerHTML = competencias();
  else caixa.innerHTML = await visaoGeral();

  return () => limpar?.();
}
// RNCWEB
