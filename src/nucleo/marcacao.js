// Marcação leve das aulas: parágrafos, listas, tabelas, blocos especiais e notação matemática sem biblioteca externa. RNCWEB
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const ROTULOS = {
  analogia: ['Pensa assim', 'lampada'],
  atencao: ['Erro comum', 'alerta'],
  enem: ['Como cai no ENEM', 'alvo'],
  dica: ['Dica', 'raio'],
  conexao: ['Conexão com outras áreas', 'nos'],
  definicao: ['Definição', 'livro-aberto'],
  formula: ['Fórmula', 'sigma'],
  exemplo: ['Exemplo resolvido', 'check-quadrado'],
  curiosidade: ['Curiosidade', 'info'],
  resumo: ['Resumindo', 'camadas']
};

export function inline(texto) {
  let s = esc(texto);
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  let anterior;
  do {
    anterior = s;
    s = s.replace(/\[\[([^[\]|]*?)\|([^[\]|]*?)\]\]/g, (_, n, d) => `<span class="fracao" role="math" aria-label="${n.replace(/<[^>]+>/g, '').trim()} sobre ${d.replace(/<[^>]+>/g, '').trim()}"><span>${n.trim()}</span><span>${d.trim()}</span></span>`);
  } while (s !== anterior);
  s = s.replace(/√\{([^{}]+)\}/g, '<span class="raiz">√<span>$1</span></span>');
  s = s.replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>').replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, '$1<em>$2</em>');
  s = s.replace(/==([^=]+)==/g, '<mark>$1</mark>');
  s = s.replace(/\[([^\]]+)\]\(((?:https?:\/\/|#\/)[^)\s]+)\)/g, (_, t, url) =>
    url.startsWith('#') ? `<a href="${url}">${t}</a>` : `<a href="${url}" target="_blank" rel="noopener noreferrer">${t}</a>`);
  return s;
}

// divide a linha da tabela em células sem quebrar as frações [[a | b]], que também usam a barra
function dividirLinha(linha) {
  const celulas = [];
  let atual = '';
  let profundidade = 0;
  const corpo = linha.trim().replace(/^\|/, '').replace(/\|$/, '');
  for (let i = 0; i < corpo.length; i++) {
    if (corpo.startsWith('[[', i)) { profundidade++; atual += '[['; i++; continue; }
    if (corpo.startsWith(']]', i) && profundidade) { profundidade--; atual += ']]'; i++; continue; }
    if (corpo[i] === '|' && !profundidade) { celulas.push(atual.trim()); atual = ''; continue; }
    atual += corpo[i];
  }
  celulas.push(atual.trim());
  return celulas;
}

function tabela(linhas) {
  const celulas = linhas.filter((l) => !/^\|\s*:?-{2,}/.test(l)).map(dividirLinha);
  const [cab, ...corpo] = celulas;
  return `<div class="tabela-rolavel"><table class="tabela tabela-aula"><thead><tr>${cab.map((c) => `<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>${corpo.map((l) => `<tr>${l.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function blocoExemplo(conteudo, titulo) {
  const linhas = conteudo.split('\n');
  const passos = [];
  const enunciado = [];
  let resposta = '';
  for (const l of linhas) {
    if (l.startsWith('>> ')) passos.push(l.slice(3));
    else if (l.startsWith('=> ')) resposta = l.slice(3);
    else enunciado.push(l);
  }
  return `<div class="bloco bloco-exemplo" data-exemplo>
    <p class="bloco-rotulo"><svg class="ic"><use href="#i-check-quadrado"/></svg>${esc(titulo || ROTULOS.exemplo[0])}</p>
    ${converter(enunciado.join('\n'))}
    <ol class="passos">${passos.map((p, i) => `<li ${i ? 'hidden' : ''}>${inline(p)}</li>`).join('')}</ol>
    ${resposta ? `<p class="resposta-exemplo" hidden><strong>Resposta:</strong> ${inline(resposta)}</p>` : ''}
    ${passos.length > 1 || resposta ? `<button type="button" class="botao botao-pequeno botao-fantasma" data-acao="proximo-passo">Próximo passo</button>` : ''}
  </div>`;
}

export function converter(texto) {
  const linhas = String(texto).replace(/\r/g, '').split('\n');
  const saida = [];
  let i = 0;
  while (i < linhas.length) {
    const linha = linhas[i];
    const aparada = linha.trim();
    if (!aparada) { i++; continue; }

    const bloco = aparada.match(/^:::(\w+)\s*(.*)$/);
    if (bloco) {
      const [, tipo, titulo] = bloco;
      const interno = [];
      i++;
      let profundidade = 1;
      while (i < linhas.length) {
        const l = linhas[i].trim();
        if (/^:::\w+/.test(l)) profundidade++;
        else if (l === ':::' && --profundidade === 0) break;
        interno.push(linhas[i]);
        i++;
      }
      i++;
      if (tipo === 'exemplo') { saida.push(blocoExemplo(interno.join('\n'), titulo)); continue; }
      if (tipo === 'formula') {
        saida.push(`<div class="bloco bloco-formula" role="group" aria-label="${esc(titulo || 'Fórmula')}">${titulo ? `<p class="bloco-rotulo">${esc(titulo)}</p>` : ''}${interno.filter((l) => l.trim()).map((l) => `<p class="formula">${inline(l.trim())}</p>`).join('')}</div>`);
        continue;
      }
      const [rotulo, ic] = ROTULOS[tipo] ?? [tipo, 'info'];
      saida.push(`<aside class="bloco bloco-${tipo}"><p class="bloco-rotulo"><svg class="ic"><use href="#i-${ic}"/></svg>${esc(titulo || rotulo)}</p>${converter(interno.join('\n'))}</aside>`);
      continue;
    }
    if (aparada.startsWith('### ')) { saida.push(`<h4>${inline(aparada.slice(4))}</h4>`); i++; continue; }
    if (aparada.startsWith('## ')) { saida.push(`<h3>${inline(aparada.slice(3))}</h3>`); i++; continue; }
    if (aparada.startsWith('|')) {
      const t = [];
      while (i < linhas.length && linhas[i].trim().startsWith('|')) t.push(linhas[i++].trim());
      saida.push(tabela(t));
      continue;
    }
    if (/^[-•] /.test(aparada)) {
      const itens = [];
      while (i < linhas.length && /^[-•] /.test(linhas[i].trim())) itens.push(linhas[i++].trim().slice(2));
      saida.push(`<ul class="lista-aula">${itens.map((t) => `<li>${inline(t)}</li>`).join('')}</ul>`);
      continue;
    }
    if (/^\d+[.)] /.test(aparada)) {
      const itens = [];
      while (i < linhas.length && /^\d+[.)] /.test(linhas[i].trim())) itens.push(linhas[i++].trim().replace(/^\d+[.)] /, ''));
      saida.push(`<ol class="lista-aula">${itens.map((t) => `<li>${inline(t)}</li>`).join('')}</ol>`);
      continue;
    }
    if (aparada.startsWith('> ')) {
      const q = [];
      while (i < linhas.length && linhas[i].trim().startsWith('> ')) q.push(linhas[i++].trim().slice(2));
      saida.push(`<blockquote>${q.map(inline).join('<br>')}</blockquote>`);
      continue;
    }
    const paragrafo = [];
    while (i < linhas.length && linhas[i].trim() && !/^(:::|##|\||[-•] |\d+[.)] |> )/.test(linhas[i].trim())) paragrafo.push(linhas[i++].trim());
    saida.push(`<p>${paragrafo.map(inline).join(' ').replace(/ \/\/ /g, '<br>')}</p>`);
  }
  return saida.join('\n');
}

// texto puro para busca e leitores: tira toda a marcação
export function textoPuro(texto) {
  return String(texto ?? '')
    .replace(/:::\w*.*$/gm, '')
    .replace(/\[\[([^|]*)\|([^\]]*)\]\]/g, '$1/$2')
    .replace(/[*=`#>|]/g, '')
    .replace(/[\^_]\{([^}]*)\}/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}
