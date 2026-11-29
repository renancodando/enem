import '../estilos/paginas.css';
import { html, bruto, $, delegar } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { avisar, confirmar } from '../nucleo/interface.js';
import { preferencias, definirPreferencia } from '../nucleo/preferencias.js';
import { baixarArquivo, formatarData } from '../nucleo/util.js';
import { bancoDisponivel } from '../nucleo/banco.js';
import { VERSAO_CONTEUDO, INDICE } from '../conteudo/indice.gerado.js';
import { pacotesDisponiveis, baixarPacote, carregarTodoConteudo } from '../conteudo/carregar.js';
import { nomeDisciplina, DISCIPLINAS } from '../conteudo/catalogo.js';
import { gerarBackup, restaurarBackup, apagarProgresso } from '../servicos/backup.js';
import { obterPerfil } from '../servicos/perfil.js';
import { abrirDialogoMeta } from '../componentes/dialogo-meta.js';

const CHAVE_OFFLINE = 'enem-uniao:offline';
const lerOffline = () => { try { return JSON.parse(localStorage.getItem(CHAVE_OFFLINE) || '{}'); } catch { return {}; } };
const gravarOffline = (v) => { try { localStorage.setItem(CHAVE_OFFLINE, JSON.stringify(v)); } catch { /* ignora */ } };

// pacotes podem juntar disciplinas (ex.: literatura-linguas); o nome legível sai das partes
const rotuloPacote = (nome) => DISCIPLINAS[nome] ? nomeDisciplina(nome) : nome.split('-').map((p) => ({ linguas: 'Inglês e Espanhol' })[p] ?? nomeDisciplina(p)).join(', ').replace(/, ([^,]+)$/, ' e $1');

const opcao = (nome, valor, atual, rotulo) => html`<label class="opcao"><input type="radio" name="${nome}" value="${valor}" ${String(atual) === String(valor) ? 'checked' : ''}><span>${rotulo}</span></label>`;

export default async function montar(alvo, { consulta }) {
  const p = preferencias();
  const perfil = await obterPerfil();
  const pacotes = pacotesDisponiveis();
  const offline = lerOffline();
  const estimativa = await navigator.storage?.estimate?.().catch(() => null);
  const persistente = await navigator.storage?.persisted?.().catch(() => false);
  const idbOk = await bancoDisponivel();
  const sw = 'serviceWorker' in navigator && !!navigator.serviceWorker.controller;

  alvo.innerHTML = html`
    <section class="pagina">
      <header class="cabecalho-pagina"><div><p class="sobretitulo">Configurações</p><h1>Do seu jeito, <em>no seu aparelho</em></h1>
        <p>Sem conta, sem senha e sem servidor: seu progresso fica salvo só neste navegador. Faça backups de vez em quando.</p></div></header>

      ${!idbOk ? html`<p class="nota-honesta">${bruto(icone('alerta'))}<span>Este navegador bloqueou o armazenamento (comum em modo anônimo). Seu progresso vale só enquanto a aba estiver aberta.</span></p>` : ''}

      <div class="duas-colunas">
        <section class="cartao secao"><h2 class="rotulo">Perfil e meta</h2>
          <p>${perfil.nome || 'Estudante'} · Enem ${perfil.metaAno} · prova em ${formatarData(perfil.dataProva)}${perfil.dataProvaConfirmada ? '' : ' (estimada)'}</p>
          <div class="acoes"><button class="botao" data-acao="meta">${bruto(icone('alvo'))}Editar meta</button><a class="botao botao-fantasma" href="#/diagnostico">${bruto(icone('cerebro'))}Refazer diagnóstico</a><a class="botao botao-fantasma" href="#/plano">${bruto(icone('calendario'))}Disponibilidade</a></div>
        </section>
        <section class="cartao secao"><h2 class="rotulo">Acessibilidade e conforto</h2>
          <fieldset class="lista-simples" style="border:0;padding:0;margin:0"><legend class="rotulo">Movimento e animações</legend>
            ${opcao('movimento', 'auto', p.movimento, 'Seguir o sistema')}${opcao('movimento', 'reduzido', p.movimento, 'Reduzir movimento')}${opcao('movimento', 'completo', p.movimento, 'Animações completas')}</fieldset>
          <fieldset class="lista-simples" style="border:0;padding:0;margin:0"><legend class="rotulo">Modo econômico (bateria e aparelhos simples)</legend>
            ${opcao('economia', 'auto', p.economia, 'Automático (detecta o aparelho)')}${opcao('economia', 'ligado', p.economia, 'Sempre ligado')}${opcao('economia', 'desligado', p.economia, 'Desligado')}</fieldset>
          <fieldset class="lista-simples" style="border:0;padding:0;margin:0"><legend class="rotulo">Contraste</legend>
            ${opcao('contraste', 'normal', p.contraste, 'Padrão')}${opcao('contraste', 'alto', p.contraste, 'Alto contraste')}</fieldset>
          <label class="campo lab-deslizante"><span>Tamanho do texto <output data-saida-escala>${['100%', '106%', '119%', '131%'][p.escala]}</output></span><input type="range" min="0" max="3" step="1" value="${p.escala}" data-escala></label>
        </section>
      </div>

      <section class="cartao secao" id="dados"><h2 class="rotulo">Backup, importação e exportação</h2>
        <p class="secao-intro">O backup é um arquivo .json com todo o seu histórico (aulas, questões, simulados, redações, flashcards, plano, anotações). Use-o para trocar de aparelho ou navegador.</p>
        <div class="acoes">
          <button class="botao botao-primario" data-acao="exportar">${bruto(icone('exportar'))}Baixar backup</button>
          <label class="botao">${bruto(icone('importar'))}Restaurar backup<input type="file" accept="application/json,.json" data-importar class="visualmente-oculto"></label>
          <a class="botao botao-fantasma" href="#/jornada">${bruto(icone('imprimir'))}Relatórios na Minha Jornada</a>
          <button class="botao botao-perigo" data-acao="apagar">${bruto(icone('lixeira'))}Apagar todo o progresso</button>
        </div>
      </section>

      <section class="cartao secao" id="offline"><h2 class="rotulo">Estudar offline</h2>
        <p class="secao-intro">${sw ? 'A estrutura da plataforma já está salva neste aparelho.' : 'O modo offline é ativado depois do primeiro carregamento completo (versão publicada).'} Baixe os conteúdos que quiser estudar sem internet — cada disciplina é um pacote separado para economizar dados.</p>
        ${estimativa ? html`<p class="rotulo">Espaço usado pelo site: ${(estimativa.usage / 1_048_576).toFixed(1).replace('.', ',')} MB · armazenamento ${persistente ? 'protegido contra limpeza automática' : 'pode ser limpo pelo navegador se faltar espaço'}</p>` : ''}
        <div class="acoes">${!persistente && navigator.storage?.persist ? html`<button class="botao botao-pequeno" data-acao="persistir">${bruto(icone('nuvem'))}Proteger meus dados</button>` : ''}<button class="botao botao-pequeno botao-primario" data-acao="baixar-tudo">${bruto(icone('baixar'))}Baixar tudo</button></div>
        <div class="grade-cartoes">${['aulas', 'questoes'].flatMap((tipo) => pacotes[tipo].map((nome) => {
          const chave = `${tipo}:${nome}`;
          const ok = offline[chave] === VERSAO_CONTEUDO;
          return html`<div class="linha-item">${bruto(icone(tipo === 'aulas' ? 'play-circulo' : 'check-quadrado'))}<span class="linha-item-texto"><strong>${tipo === 'aulas' ? 'Aulas' : 'Questões'} de ${rotuloPacote(nome)}</strong><small>${tipo === 'questoes' ? `${INDICE.questoesPorDisciplina[nome] ?? 0} questões` : `${INDICE.aulas.filter((a) => a.arquivo === nome).length} aulas`}</small></span>
            <button class="botao botao-pequeno ${ok ? '' : 'botao-primario'}" data-acao="baixar" data-tipo="${tipo}" data-nome="${nome}" ${ok ? 'disabled' : ''}>${ok ? 'Salvo' : 'Baixar'}</button></div>`;
        }))}</div>
        <p class="rotulo" data-progresso-offline></p>
      </section>

      <div class="duas-colunas">
        <section class="cartao secao"><h2 class="rotulo">Privacidade</h2>
          <ul class="lista-aula" style="font-size:.9rem;color:var(--texto-2)"><li>Não há cadastro, login, anúncios nem rastreadores.</li><li>Nenhum dado de estudo sai do seu aparelho — não existe servidor recebendo seu progresso.</li><li>Links externos (Inep, IBGE etc.) só são acessados quando você clica neles.</li></ul>
        </section>
        <section class="cartao secao"><h2 class="rotulo">Sobre</h2>
          <p style="font-size:.9rem;color:var(--texto-2)">ENEM União — plataforma gratuita de preparação para o Enem, por RNCWEB. Versão do conteúdo: <code>${VERSAO_CONTEUDO}</code>. ${INDICE.totais.aulas} aulas, ${(INDICE.totais.questoes + INDICE.totais.questoesGeradas + INDICE.totais.questoesCartoes).toLocaleString('pt-BR')} questões (${INDICE.totais.questoes} escritas à mão, as demais geradas e identificadas), ${INDICE.totais.flashcards} flashcards, ${INDICE.totais.mapas} mapas mentais, ${INDICE.totais.laboratorios} laboratórios e ${INDICE.totais.temasRedacao} temas de redação publicados.</p>
          <p style="font-size:.84rem;color:var(--texto-3)">Enem é um exame do Inep/MEC. Esta plataforma é independente e não tem vínculo com o Inep. Materiais autorais estão identificados; conteúdos aguardando revisão técnica são sinalizados em cada aula.</p>
        </section>
      </div>
    </section>`;

  const aoMudar = (e) => {
    const t = e.target;
    if (t.name === 'movimento' || t.name === 'economia' || t.name === 'contraste') definirPreferencia(t.name, t.value);
    if (t.matches('[data-escala]')) { definirPreferencia('escala', Number(t.value)); $('[data-saida-escala]', alvo).textContent = ['100%', '106%', '119%', '131%'][t.value]; }
    if (t.matches('[data-importar]') && t.files?.[0]) importar(t.files[0]);
  };
  alvo.addEventListener('change', aoMudar);
  alvo.addEventListener('input', aoMudar);

  async function importar(arquivo) {
    let obj;
    try { obj = JSON.parse(await arquivo.text()); } catch { avisar('O arquivo não é um JSON válido.', { tipo: 'erro' }); return; }
    if (!await confirmar('Restaurar este backup?', `O progresso atual deste aparelho será substituído pelo do arquivo (gerado em ${obj?.geradoEm ? formatarData(obj.geradoEm, { hora: true }) : 'data desconhecida'}).`, { rotulo: 'Restaurar', perigo: true })) return;
    try {
      await restaurarBackup(obj);
      avisar('Backup restaurado. Recarregando…', { tipo: 'sucesso' });
      setTimeout(() => location.reload(), 900);
    } catch (erro) { avisar(erro.message, { tipo: 'erro', duracao: 7000 }); }
  }

  const soltar = delegar(alvo, 'click', {
    meta: () => abrirDialogoMeta(),
    exportar: async () => {
      const b = await gerarBackup();
      baixarArquivo(`enem-uniao-backup-${b.geradoEm.slice(0, 10)}.json`, JSON.stringify(b));
      avisar('Backup baixado. Guarde o arquivo em local seguro.', { tipo: 'sucesso' });
    },
    apagar: async () => {
      if (!await confirmar('Apagar TODO o progresso?', 'Tempo de estudo, questões, simulados, redações, flashcards, plano e anotações deste aparelho serão apagados. Baixe um backup antes, se quiser guardar.', { rotulo: 'Apagar tudo', perigo: true })) return;
      await apagarProgresso();
      avisar('Progresso apagado.', { tipo: 'sucesso' });
      setTimeout(() => location.assign('#/'), 600);
      setTimeout(() => location.reload(), 900);
    },
    persistir: async (_, b) => {
      const ok = await navigator.storage.persist();
      avisar(ok ? 'Dados protegidos contra limpeza automática.' : 'O navegador não concedeu a proteção agora (ele decide com base no uso do site).', { tipo: ok ? 'sucesso' : 'info' });
      if (ok) b.remove();
    },
    baixar: async (_, b) => {
      b.disabled = true; b.textContent = 'Baixando…';
      try {
        await baixarPacote(b.dataset.tipo, b.dataset.nome);
        const o = lerOffline(); o[`${b.dataset.tipo}:${b.dataset.nome}`] = VERSAO_CONTEUDO; gravarOffline(o);
        b.textContent = 'Salvo'; b.classList.remove('botao-primario');
      } catch { b.disabled = false; b.textContent = 'Tentar de novo'; avisar('Falha ao baixar. Verifique a conexão.', { tipo: 'erro' }); }
    },
    'baixar-tudo': async (_, b) => {
      b.disabled = true;
      const saida = $('[data-progresso-offline]', alvo);
      try {
        await carregarTodoConteudo((f) => { saida.textContent = `Baixando conteúdos… ${Math.round(f * 100)}%`; });
        const o = lerOffline();
        for (const tipo of ['aulas', 'questoes']) for (const nome of pacotes[tipo]) o[`${tipo}:${nome}`] = VERSAO_CONTEUDO;
        gravarOffline(o);
        saida.textContent = 'Tudo salvo para estudar offline.';
        alvo.querySelectorAll('[data-acao="baixar"]').forEach((x) => { x.disabled = true; x.textContent = 'Salvo'; x.classList.remove('botao-primario'); });
      } catch { saida.textContent = 'Falha no download. Tente de novo com conexão.'; b.disabled = false; }
    }
  });
  if (consulta.get('secao')) requestAnimationFrame(() => document.getElementById(consulta.get('secao'))?.scrollIntoView({ block: 'start' }));
  return () => { soltar(); alvo.removeEventListener('change', aoMudar); alvo.removeEventListener('input', aoMudar); };
}
// RNCWEB
