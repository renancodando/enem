import '../estilos/paginas.css';
import { html, bruto, delegar } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { abrirDialogo, avisar } from '../nucleo/interface.js';
import { salvar, todos, remover } from '../nucleo/banco.js';
import { formatarData, idAleatorio } from '../nucleo/util.js';
import { FONTE_INEP } from '../conteudo/catalogo.js';
import { TEMAS_OFICIAIS } from '../conteudo/redacao/temas.js';
import { graficoLinhas } from '../componentes/graficos.js';
import { registrarAcao } from '../servicos/registro.js';

// formato oficial por período (público e documentado pelo Inep)
function formato(ano) {
  if (ano <= 2008) return { rotulo: '63 questões interdisciplinares + redação, em um dia', areas: [['total', 'Acertos (de 63)', 63]] };
  return {
    rotulo: ano >= 2017 ? '180 questões + redação, em dois domingos' : '180 questões + redação, em dois dias consecutivos',
    areas: [['linguagens', 'Linguagens (de 45)', 45], ['humanas', 'Humanas (de 45)', 45], ['natureza', 'Natureza (de 45)', 45], ['matematica', 'Matemática (de 45)', 45]]
  };
}

export default async function montar(alvo) {
  const { ACERVO, COLETADO_EM } = await import('../conteudo/acervo-inep.js');
  const anos = [...new Set(TEMAS_OFICIAIS.map((t) => t.ano))].sort((a, b) => b - a);
  const desenhar = async () => {
    const registros = (await todos('provas')).sort((a, b) => a.registradoEm - b.registradoEm);
    const novoFormato = registros.filter((r) => r.ano >= 2009);
    alvo.innerHTML = html`
      <section class="pagina" data-area="matematica">
        <header class="cabecalho-pagina">
          <div><p class="sobretitulo">Provas anteriores</p><h1>Todas as edições, <em>direto da fonte</em></h1>
            <p>As provas e gabaritos oficiais de ${anos.at(-1)} a ${anos[0]} estão no acervo público do Inep. Faça a prova impressa ou no PDF, corrija com o gabarito oficial e registre aqui seus acertos para acompanhar a evolução.</p></div>
          <a class="botao botao-primario" href="${FONTE_INEP.provas}" target="_blank" rel="noopener noreferrer">${bruto(icone('link'))}Acervo oficial do Inep</a>
        </header>
        <p class="nota-honesta">${bruto(icone('link'))}<span>${Object.values(ACERVO).flat().reduce((s2, g) => s2 + g.arquivos.length, 0)} links oficiais de ${Object.keys(ACERVO).length} edições, coletados das páginas do Inep em ${formatarData(COLETADO_EM)}. Os arquivos ficam no servidor do Inep (download.inep.gov.br).</span></p>
        <p class="nota-honesta">${bruto(icone('info'))}<span>Não reproduzimos as provas oficiais aqui porque elas contêm textos, imagens e gráficos de terceiros com direitos reservados. Também não reescrevemos questões oficiais “de memória”: tudo o que você resolve no nosso banco é autoral e identificado como tal.</span></p>

        ${registros.length ? html`
          <section class="cartao secao">
            <h2 class="rotulo">Sua evolução nas provas oficiais registradas</h2>
            ${novoFormato.length ? bruto(graficoLinhas({
              titulo: 'Acertos por área nas provas oficiais',
              rotulos: novoFormato.map((r) => `${r.ano}`),
              series: [{ nome: 'Total de acertos (de 180)', valores: novoFormato.map((r) => ['linguagens', 'humanas', 'natureza', 'matematica'].reduce((s, a) => s + (r.acertos[a] ?? 0), 0)) }],
              maximo: 180
            })) : ''}
            <div class="tabela-rolavel"><table class="tabela"><thead><tr><th>Edição</th><th>Registrado em</th><th class="num">LC</th><th class="num">CH</th><th class="num">CN</th><th class="num">MT</th><th class="num">Total</th><th></th></tr></thead>
              <tbody>${[...registros].reverse().map((r) => {
                const total = Object.values(r.acertos).reduce((s, v) => s + (v ?? 0), 0);
                return html`<tr><td>Enem ${r.ano}</td><td>${formatarData(r.registradoEm, { curta: true })}</td>
                  ${['linguagens', 'humanas', 'natureza', 'matematica'].map((a) => html`<td class="num">${r.acertos[a] ?? '—'}</td>`)}
                  <td class="num"><strong>${total}</strong>/${r.ano <= 2008 ? 63 : 180}</td><td><button class="botao botao-pequeno botao-fantasma botao-icone" data-acao="apagar" data-id="${r.id}" aria-label="Apagar registro">${bruto(icone('lixeira'))}</button></td></tr>`;
              })}</tbody></table></div>
            <p class="secao-intro">Estes números são os acertos que você informou. A nota oficial usa TRI e não é calculada aqui.</p>
          </section>` : ''}

        <div class="grade-cartoes">
          ${anos.map((ano) => {
            const temas = TEMAS_OFICIAIS.filter((t) => t.ano === ano);
            const feitos = registros.filter((r) => r.ano === ano).length;
            return html`
              <article class="cartao-item">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h3 style="font-size:1.4rem">Enem ${ano}</h3>${feitos ? html`<span class="etiqueta etiqueta-verde">${feitos}× registrada</span>` : ''}</div>
                <p>${formato(ano).rotulo}</p>
                ${temas.map((t) => html`<p><strong style="color:var(--texto)">Redação${temas.length > 1 ? ` (${t.aplicacao.toLowerCase()})` : ''}:</strong> ${t.titulo}</p>`)}
                ${ACERVO[ano] ? html`<details class="cadernos"><summary>${ACERVO[ano].reduce((s2, g) => s2 + g.arquivos.length, 0)} arquivos oficiais (provas, gabaritos e versões acessíveis)</summary>
                  <ul class="lista-cadernos">${ACERVO[ano].map((g) => html`<li><span>${g.aplicacao && !g.caderno.toLowerCase().includes(g.aplicacao.toLowerCase()) ? `${g.aplicacao} · ` : ''}${g.caderno}</span><span class="links-caderno">${g.arquivos.map((a) => html`<a href="${a.url}" target="_blank" rel="noopener noreferrer">${a.rotulo}</a>`)}</span></li>`)}</ul></details>` : ''}
                <div class="acoes" style="margin-top:auto">
                  <a class="botao botao-pequeno" href="${FONTE_INEP.provas}/${ano}" target="_blank" rel="noopener noreferrer">${bruto(icone('baixar'))}Página no Inep</a>
                  <button class="botao botao-pequeno botao-primario" data-acao="registrar" data-ano="${ano}">${bruto(icone('check'))}Registrar acertos</button>
                  <a class="botao botao-pequeno botao-fantasma" href="#/redacao/escrever?tema=${temas[0].id}">${bruto(icone('lapis'))}Treinar redação</a>
                </div>
              </article>`;
          })}
        </div>
      </section>`;
  };
  await desenhar();
  return delegar(alvo, 'click', {
    registrar: async (_, b) => {
      const ano = Number(b.dataset.ano);
      const f = formato(ano);
      const { valor, dados } = await abrirDialogo({
        titulo: `Registrar acertos — Enem ${ano}`,
        corpo: `<p style="color:var(--texto-2);font-size:.9rem">Corrija sua prova com o gabarito oficial do Inep e informe quantas questões acertou. Deixe em branco a área que você não fez.</p>
          <div class="grade-filtros">${f.areas.map(([id, rot, max]) => `<label class="campo"><span>${rot}</span><input class="entrada" type="number" name="${id}" min="0" max="${max}"></label>`).join('')}</div>
          <label class="campo"><span>Tempo gasto (min, opcional)</span><input class="entrada" type="number" name="tempo" min="0" max="700"></label>`,
        acoes: [{ rotulo: 'Cancelar', valor: 'n', tipo: 'cancelar', classe: 'botao-fantasma' }, { rotulo: 'Salvar', valor: 's', classe: 'botao-primario' }]
      });
      if (valor !== 's') return;
      const acertos = {};
      for (const [id, , max] of f.areas) if (dados[id] !== '') acertos[id] = Math.max(0, Math.min(max, Number(dados[id])));
      if (!Object.keys(acertos).length) return;
      await salvar('provas', { id: idAleatorio('prova-'), ano, acertos, tempoMin: Number(dados.tempo) || null, registradoEm: Date.now() });
      await registrarAcao('prova-oficial', { xp: 50, descricao: `Registrou resultado da prova oficial do Enem ${ano}`, refId: String(ano), duracaoMs: (Number(dados.tempo) || 0) * 60_000 });
      avisar('Resultado registrado.', { tipo: 'sucesso' });
      desenhar();
    },
    apagar: async (_, b) => { await remover('provas', b.dataset.id); desenhar(); }
  });
}
// RNCWEB
