import '../estilos/leitor.css';
import { html, bruto, delegar, $, $$ } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { converter, inline } from '../nucleo/marcacao.js';
import { avisar } from '../nucleo/interface.js';
import { preferencias, definirPreferencia } from '../nucleo/preferencias.js';
import { normalizar, debounce } from '../nucleo/util.js';
import { salvar, todos } from '../nucleo/banco.js';
import { carregarAula, metaAula, carregarQuestoes } from '../conteudo/carregar.js';
import { INDICE } from '../conteudo/indice.gerado.js';
import { areaPorId, nomeDisciplina } from '../conteudo/catalogo.js';
import { topicoPorId } from '../conteudo/topicos.js';
import { iniciarCronometro } from '../servicos/cronometro.js';
import { progressoAula, marcarSecaoVista, concluirAula, alternarFavoritaAula, mapaProgressoAulas } from '../servicos/progresso.js';
import { htmlQuestao, montarQuestao } from '../componentes/questao.js';

function htmlExercicio(ex, i) {
  return html`
    <div class="exercicio" data-exercicio="${i}">
      <p class="exercicio-numero">Exercício guiado ${i + 1}</p>
      <div class="texto-aula">${bruto(converter(ex.pergunta))}</div>
      ${ex.tipo === 'escolha'
        ? html`<div class="exercicio-opcoes" role="radiogroup">${ex.opcoes.map((o, j) => html`<label class="opcao"><input type="radio" name="ex-${i}" value="${j}"><span>${bruto(inline(o))}</span></label>`)}</div>`
        : html`<label class="campo exercicio-campo"><span>Sua resposta${ex.unidade ? ` (${ex.unidade})` : ''}</span><input class="entrada" name="ex-${i}" inputmode="${ex.tipo === 'numero' ? 'decimal' : 'text'}" autocomplete="off"></label>`}
      <div class="exercicio-acoes">
        <button type="button" class="botao botao-pequeno botao-primario" data-acao="verificar" data-i="${i}">Verificar</button>
        ${ex.dicas?.length ? html`<button type="button" class="botao botao-pequeno botao-fantasma" data-acao="dica" data-i="${i}">${bruto(icone('lampada'))}Pedir dica (${ex.dicas.length})</button>` : ''}
        <button type="button" class="botao botao-pequeno botao-fantasma" data-acao="ver-solucao" data-i="${i}">Ver solução</button>
      </div>
      <ol class="dicas"></ol>
      <div class="exercicio-retorno" aria-live="polite"></div>
    </div>`;
}

function conferir(ex, valor) {
  if (ex.tipo === 'escolha') return Number(valor) === ex.resposta;
  if (ex.tipo === 'numero') {
    const n = Number(String(valor).replace(/\s/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.'));
    return Number.isFinite(n) && Math.abs(n - ex.resposta) <= (ex.tolerancia ?? 0.011);
  }
  const aceitas = [].concat(ex.resposta).map(normalizar);
  return aceitas.includes(normalizar(valor));
}

export default async function montar(alvo, { params, consulta }) {
  const meta = metaAula(params.id);
  const aula = meta && await carregarAula(params.id);
  if (!aula) {
    alvo.innerHTML = html`<section class="pagina vazio">${bruto(icone('livro-aberto'))}<strong>Aula não encontrada</strong><a class="botao botao-primario" href="#/aulas">Ver todas as aulas</a></section>`;
    return;
  }
  const area = areaPorId(aula.area);
  const topico = topicoPorId(aula.topico);
  const [progresso, mapa, questoesDisciplina] = await Promise.all([progressoAula(aula.id), mapaProgressoAulas(), carregarQuestoes([aula.disciplina])]);
  const questoes = questoesDisciplina.filter((q) => q.aula === aula.id);
  const nGeradas = INDICE.geradasPorTopico?.[aula.topico] ?? 0;
  const prereqPendentes = (aula.prerequisitos ?? []).map(metaAula).filter((m) => m && !mapa.get(m.id)?.concluidaEm);
  const indiceAtual = INDICE.aulas.findIndex((a) => a.id === aula.id);
  const proxima = INDICE.aulas.slice(indiceAtual + 1).find((a) => a.disciplina === aula.disciplina) ?? null;
  const pref = preferencias();

  const secoesExtras = [
    aula.exercicios?.length && { id: 'exercicios', titulo: 'Exercícios guiados' },
    (questoes.length || nGeradas) && { id: 'questoes', titulo: 'Questões no estilo ENEM' },
    { id: 'resumo', titulo: 'Resumo e fórmulas' },
    aula.flashcards?.length && { id: 'flashcards', titulo: 'Flashcards' },
    { id: 'referencias', titulo: 'Referências e revisão' }
  ].filter(Boolean);
  const totalSecoes = aula.secoes.length + secoesExtras.length;

  alvo.innerHTML = html`
    <article class="pagina pagina-aula" data-area="${aula.area}" data-leitura="${pref.leituraTema}" style="--fonte-leitura:${pref.leituraFonte}">
      <div class="progresso-leitura" aria-hidden="true"><i></i></div>
      <header class="cabecalho-aula">
        <nav class="migalhas" aria-label="Caminho">
          <a href="#/trilhas/${aula.area}">${area.nome}</a>${nomeDisciplina(aula.disciplina) !== area.nome ? html`<span>›</span><a href="#/aulas?disciplina=${aula.disciplina}">${nomeDisciplina(aula.disciplina)}</a>` : ''}${topico ? html`<span>›</span><span>${topico.nome}</span>` : ''}
        </nav>
        <h1>${aula.titulo}</h1>
        <div class="aula-meta">
          <span>${bruto(icone('relogio'))}${aula.duracaoMin} min</span>
          <span>${bruto(icone('camadas'))}${aula.nivel}</span>
          ${aula.habilidades?.length ? html`<span title="Habilidades da Matriz de Referência">${bruto(icone('alvo'))}${aula.habilidades.join(', ').replace(/-/g, ' ')}</span>` : ''}
          <span class="etiqueta ${aula.revisao?.status === 'revisado' ? 'etiqueta-verde' : 'etiqueta-laranja'}">${aula.revisao?.status === 'revisado' ? 'Conteúdo revisado' : 'Revisão técnica pendente'}</span>
          ${progresso.concluidaEm ? html`<span class="etiqueta etiqueta-verde">${bruto(icone('check'))}Concluída</span>` : ''}
        </div>
        <div class="aula-ferramentas">
          <button type="button" class="botao botao-pequeno botao-fantasma" data-acao="favoritar" aria-pressed="${!!progresso.favorita}">${bruto(icone('estrela'))}<span>Favoritar</span></button>
          <button type="button" class="botao botao-pequeno botao-fantasma" data-acao="modo-leitura" aria-pressed="false">${bruto(icone('livro-aberto'))}<span>Modo leitura</span></button>
          <button type="button" class="botao botao-pequeno botao-fantasma" data-acao="fonte" data-delta="-1">A−<span class="visualmente-oculto"> diminuir texto</span></button>
          <button type="button" class="botao botao-pequeno botao-fantasma" data-acao="fonte" data-delta="1">A+<span class="visualmente-oculto"> aumentar texto</span></button>
          <button type="button" class="botao botao-pequeno botao-fantasma" data-acao="tema-leitura">${bruto(icone('contraste'))}<span>Papel/escuro</span></button>
          <button type="button" class="botao botao-pequeno botao-fantasma" data-acao="anotacoes" aria-expanded="false">${bruto(icone('nota'))}<span>Anotações</span></button>
        </div>
        ${prereqPendentes.length ? html`
          <div class="nota-honesta">${bruto(icone('info'))}<span>Se esta aula parecer pesada, vale ver antes: ${prereqPendentes.map((p, i) => html`${i ? ', ' : ''}<a href="#/aula/${p.id}" class="link-seta">${p.tituloCurto}</a>`)}.</span></div>` : ''}
      </header>

      <div class="aula-corpo">
        <nav class="sumario" aria-label="Seções da aula">
          <p class="sumario-titulo">Nesta aula <span data-contagem>${progresso.secoesVistas.length}/${totalSecoes}</span></p>
          <ol>
            ${aula.secoes.map((s, i) => html`<li><a href="#/aula/${aula.id}?secao=s${i}" data-ir="s${i}" data-visto="${progresso.secoesVistas.includes(i)}">${s.titulo}</a></li>`)}
            ${secoesExtras.map((s, j) => html`<li><a href="#/aula/${aula.id}?secao=${s.id}" data-ir="${s.id}" data-visto="${progresso.secoesVistas.includes(aula.secoes.length + j)}">${s.titulo}</a></li>`)}
          </ol>
        </nav>

        <div class="aula-texto">
          ${aula.secoes.map((s, i) => html`
            <section class="secao-aula" id="s${i}" data-indice="${i}">
              <h2>${s.titulo}</h2>
              <div class="texto-aula">${bruto(converter(s.texto ?? ''))}</div>
              ${s.laboratorio ? html`<div class="lab-embutido" data-lab="${s.laboratorio}"><div class="carregando"></div></div>` : ''}
            </section>`)}

          ${aula.exercicios?.length ? html`
            <section class="secao-aula" id="exercicios" data-indice="${aula.secoes.length + secoesExtras.findIndex((s) => s.id === 'exercicios')}">
              <h2>Exercícios guiados</h2>
              <p class="secao-intro">Tente sozinho primeiro. As dicas aparecem uma de cada vez — use só o necessário.</p>
              ${aula.exercicios.map(htmlExercicio)}
            </section>` : ''}

          ${questoes.length || nGeradas ? html`
            <section class="secao-aula" id="questoes" data-indice="${aula.secoes.length + secoesExtras.findIndex((s) => s.id === 'questoes')}">
              <h2>Questões no estilo ENEM</h2>
              ${questoes.length ? html`<p class="secao-intro">Questões autorais, escritas para treinar exatamente o que esta aula ensinou. Cada resposta entra no seu histórico.</p>` : ''}
              ${questoes.length ? html`<div class="lista-questoes-aula">${questoes.map((q, i) => htmlQuestao(q, { numero: i + 1 }))}</div>` : ''}
              ${nGeradas ? html`<p class="secao-intro"><a class="link-seta" href="#/questoes?topico=${aula.topico}&origem=geradas">Treinar com ${nGeradas.toLocaleString('pt-BR')} variações geradas deste assunto</a> — mesmos tipos de cálculo, com números e contextos diferentes.</p>` : ''}
            </section>` : ''}

          <section class="secao-aula" id="resumo" data-indice="${aula.secoes.length + secoesExtras.findIndex((s) => s.id === 'resumo')}">
            <h2>Resumo e fórmulas</h2>
            <ul class="resumo-aula">${(aula.resumo ?? []).map((r) => html`<li>${bruto(inline(r))}</li>`)}</ul>
            ${aula.formulas?.length ? html`
              <div class="grade-formulas">
                ${aula.formulas.map((f) => html`<div class="cartao-formula"><p class="rotulo">${f.nome}</p><p class="formula">${bruto(inline(f.expressao))}</p>${f.explicacao ? html`<p class="formula-explicacao">${bruto(inline(f.explicacao))}</p>` : ''}</div>`)}
              </div>` : ''}
          </section>

          ${aula.flashcards?.length ? html`
            <section class="secao-aula" id="flashcards" data-indice="${aula.secoes.length + secoesExtras.findIndex((s) => s.id === 'flashcards')}">
              <h2>Flashcards da aula</h2>
              <p class="secao-intro">Toque para virar. Todos já entram automaticamente no seu baralho de ${nomeDisciplina(aula.disciplina)} com repetição espaçada.</p>
              <div class="grade-cartoes-aula">
                ${aula.flashcards.map((c) => html`<button type="button" class="cartao-virar" data-acao="virar" aria-pressed="false"><span class="face frente">${bruto(inline(c.frente))}</span><span class="face verso">${bruto(inline(c.verso))}</span></button>`)}
              </div>
              <a class="link-seta" href="#/flashcards/${aula.disciplina}">Estudar o baralho de ${nomeDisciplina(aula.disciplina)} ${bruto(icone('seta-direita'))}</a>
            </section>` : ''}

          <section class="secao-aula" id="referencias" data-indice="${aula.secoes.length + secoesExtras.findIndex((s) => s.id === 'referencias')}">
            <h2>Referências e revisão</h2>
            <ul class="referencias">${(aula.referencias ?? []).map((r) => html`<li>${r.url ? html`<a href="${r.url}" target="_blank" rel="noopener noreferrer">${r.texto}</a>` : r.texto}</li>`)}</ul>
            <p class="secao-intro">Status: ${aula.revisao?.status === 'revisado' ? `revisado${aula.revisao.observacao ? ` — ${aula.revisao.observacao}` : ''}` : 'texto autoral aguardando revisão técnica por especialista da disciplina. Encontrou um erro? Anote e compare com as referências acima.'}</p>
            <p class="secao-intro">Ao concluir, o sistema agenda revisões desta aula para daqui a 1, 7 e 30 dias.</p>
          </section>

          <footer class="rodape-aula">
            <button type="button" class="botao botao-primario" data-acao="concluir" ${progresso.concluidaEm ? 'disabled' : ''}>${bruto(icone('check'))}${progresso.concluidaEm ? 'Aula concluída' : 'Concluir aula'}</button>
            ${proxima ? html`<a class="botao" href="#/aula/${proxima.id}">Próxima: ${proxima.tituloCurto} ${bruto(icone('seta-direita'))}</a>` : ''}
          </footer>
        </div>

        <aside class="painel-anotacoes" hidden aria-label="Anotações da aula">
          <div class="painel-anotacoes-cabecalho"><strong>Minhas anotações</strong><button type="button" class="botao botao-fantasma botao-icone" data-acao="anotacoes" aria-label="Fechar anotações">${bruto(icone('x'))}</button></div>
          <textarea class="area-texto" rows="14" placeholder="Escreva com suas palavras o que entendeu. Isso fixa muito mais do que copiar." data-anotacao></textarea>
          <p class="rotulo" data-salvo>Salva automaticamente.</p>
        </aside>
      </div>
    </article>`;

  const pagina = $('.pagina-aula', alvo);
  const pararCronometro = iniciarCronometro({ tipo: 'aula', refId: aula.id, disciplina: aula.disciplina, area: aula.area, titulo: aula.titulo });
  const vistas = new Set(progresso.secoesVistas);
  const limpezas = [];

  const observador = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      const i = Number(e.target.dataset.indice);
      const link = $(`[data-ir="${e.target.id}"]`, pagina);
      $$('.sumario a', pagina).forEach((a) => a.removeAttribute('aria-current'));
      link?.setAttribute('aria-current', 'true');
      if (!vistas.has(i)) {
        vistas.add(i);
        link?.setAttribute('data-visto', 'true');
        $('[data-contagem]', pagina).textContent = `${vistas.size}/${totalSecoes}`;
        marcarSecaoVista(aula.id, i);
      }
    }
  }, { rootMargin: '-35% 0px -55% 0px' });
  $$('.secao-aula', pagina).forEach((s) => observador.observe(s));

  const barra = $('.progresso-leitura i', pagina);
  const aoRolar = () => {
    const r = pagina.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
    barra.style.transform = `scaleX(${p})`;
  };
  addEventListener('scroll', aoRolar, { passive: true });

  for (const q of questoes) limpezas.push(montarQuestao(pagina, q, { origem: `aula:${aula.id}` }));

  const labs = $$('[data-lab]', pagina);
  if (labs.length) {
    const { LABORATORIOS } = await import('../laboratorios/registro.js');
    const obsLab = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting || e.target.dataset.montado) continue;
        e.target.dataset.montado = '1';
        const lab = LABORATORIOS.find((l) => l.id === e.target.dataset.lab);
        if (!lab) { e.target.remove(); continue; }
        lab.carregar().then((m) => { e.target.innerHTML = ''; limpezas.push(m.default(e.target, { embutido: true })); });
      }
    }, { rootMargin: '300px' });
    labs.forEach((l) => obsLab.observe(l));
    limpezas.push(() => obsLab.disconnect());
  }

  const textoAnotacao = $('[data-anotacao]', pagina);
  const anotacaoId = `aula-${aula.id}`;
  todos('anotacoes').then((lista) => { const a = lista.find((n) => n.id === anotacaoId); if (a) textoAnotacao.value = a.texto; });
  const salvarAnotacao = debounce(async () => {
    await salvar('anotacoes', { id: anotacaoId, titulo: aula.titulo, texto: textoAnotacao.value, refId: aula.id, disciplina: aula.disciplina, atualizadaEm: Date.now(), criadaEm: Date.now() });
    $('[data-salvo]', pagina).textContent = `Salvo às ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}.`;
  }, 700);
  textoAnotacao.addEventListener('input', salvarAnotacao);

  const dicasMostradas = new Map();
  const soltar = delegar(pagina, 'click', {
    'proximo-passo': (_, b) => {
      const bloco = b.closest('[data-exemplo]');
      const oculto = $('.passos li[hidden]', bloco);
      if (oculto) oculto.hidden = false;
      else { const r = $('.resposta-exemplo', bloco); if (r) r.hidden = false; }
      if (!$('.passos li[hidden]', bloco) && !$('.resposta-exemplo[hidden]', bloco)) b.remove();
    },
    verificar: (_, b) => {
      const i = Number(b.dataset.i);
      const ex = aula.exercicios[i];
      const caixa = $(`[data-exercicio="${i}"]`, pagina);
      const valor = ex.tipo === 'escolha' ? $('input:checked', caixa)?.value : $('input', caixa).value;
      const retorno = $('.exercicio-retorno', caixa);
      if (valor == null || valor === '') { retorno.innerHTML = '<p class="retorno-neutro">Responda antes de verificar 🙂</p>'; return; }
      const ok = conferir(ex, valor);
      caixa.dataset.estado = ok ? 'certo' : 'errado';
      retorno.innerHTML = ok
        ? html`<p class="retorno-certo">${bruto(icone('check'))}Isso aí!</p><div class="texto-aula">${bruto(converter(ex.explicacao))}</div>`
        : html`<p class="retorno-errado">${bruto(icone('x'))}Ainda não. ${ex.dicas?.length ? 'Peça uma dica ou tente de novo.' : 'Tente de novo.'}</p>`;
    },
    dica: (_, b) => {
      const i = Number(b.dataset.i);
      const ex = aula.exercicios[i];
      const n = dicasMostradas.get(i) ?? 0;
      if (n >= ex.dicas.length) return;
      $(`[data-exercicio="${i}"] .dicas`, pagina).insertAdjacentHTML('beforeend', `<li>${inline(ex.dicas[n])}</li>`);
      dicasMostradas.set(i, n + 1);
      const restantes = ex.dicas.length - n - 1;
      b.lastChild.textContent = restantes ? `Pedir dica (${restantes})` : 'Sem mais dicas';
      if (!restantes) b.disabled = true;
    },
    'ver-solucao': (_, b) => {
      const i = Number(b.dataset.i);
      const ex = aula.exercicios[i];
      const resposta = ex.tipo === 'escolha' ? inline(ex.opcoes[ex.resposta]) : `${[].concat(ex.resposta)[0]}${ex.unidade ? ` ${ex.unidade}` : ''}`;
      $(`[data-exercicio="${i}"] .exercicio-retorno`, pagina).innerHTML = html`<p class="retorno-neutro"><strong>Resposta:</strong> ${bruto(resposta)}</p><div class="texto-aula">${bruto(converter(ex.explicacao))}</div>`;
    },
    virar: (_, b) => b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')),
    favoritar: async (_, b) => {
      const fav = await alternarFavoritaAula(aula.id);
      b.setAttribute('aria-pressed', String(fav));
      avisar(fav ? 'Aula salva nos favoritos.' : 'Aula removida dos favoritos.', { duracao: 1800 });
    },
    'modo-leitura': (_, b) => {
      const ativo = document.documentElement.toggleAttribute('data-modo-leitura');
      b.setAttribute('aria-pressed', String(ativo));
    },
    fonte: (_, b) => {
      const atual = preferencias().leituraFonte;
      const nova = Math.min(1.5, Math.max(.9, +(atual + Number(b.dataset.delta) * .08).toFixed(2)));
      definirPreferencia('leituraFonte', nova);
      pagina.style.setProperty('--fonte-leitura', nova);
    },
    'tema-leitura': () => {
      const novo = preferencias().leituraTema === 'papel' ? 'escuro' : 'papel';
      definirPreferencia('leituraTema', novo);
      pagina.dataset.leitura = novo;
    },
    anotacoes: () => {
      const painel = $('.painel-anotacoes', pagina);
      painel.hidden = !painel.hidden;
      $$('[data-acao="anotacoes"]', pagina).forEach((b) => b.setAttribute('aria-expanded', String(!painel.hidden)));
      if (!painel.hidden) textoAnotacao.focus();
    },
    concluir: async (_, b) => {
      const proporcao = vistas.size / totalSecoes;
      if (proporcao < .6) {
        const { confirmar } = await import('../nucleo/interface.js');
        if (!await confirmar('Concluir mesmo assim?', `Você passou por ${vistas.size} de ${totalSecoes} partes da aula. Concluir agora agenda as revisões, mas o ideal é ler tudo e fazer os exercícios.`, { rotulo: 'Concluir' })) return;
      }
      await concluirAula(meta);
      b.disabled = true;
      b.innerHTML = `${icone('check')}Aula concluída`;
      avisar('Aula concluída! Revisões agendadas para 1, 7 e 30 dias.', { tipo: 'sucesso' });
    }
  });

  const irPara = consulta.get('secao');
  if (irPara) requestAnimationFrame(() => document.getElementById(irPara)?.scrollIntoView({ block: 'start' }));
  $$('.sumario a', pagina).forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById(a.dataset.ir)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', a.getAttribute('href'));
  }));

  return () => {
    pararCronometro();
    observador.disconnect();
    removeEventListener('scroll', aoRolar);
    soltar();
    salvarAnotacao.cancelar?.();
    document.documentElement.removeAttribute('data-modo-leitura');
    limpezas.forEach((f) => typeof f === 'function' && f());
  };
}
// RNCWEB
