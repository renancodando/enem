import '../estilos/paginas.css';
import { html, bruto } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { AREAS, nomeDisciplina } from '../conteudo/catalogo.js';
import { INDICE } from '../conteudo/indice.gerado.js';
import { LABORATORIOS } from '../laboratorios/registro.js';
import { iniciarCronometro } from '../servicos/cronometro.js';

export default async function montar(alvo, { params }) {
  const lab = LABORATORIOS.find((l) => l.id === params.id);
  if (lab) {
    const aulas = INDICE.aulas.filter((a) => a.laboratorios.includes(lab.id));
    alvo.innerHTML = html`
      <section class="pagina" data-area="${lab.area}">
        <header class="cabecalho-pagina">
          <div><p class="sobretitulo">Laboratório · ${nomeDisciplina(lab.disciplina)}</p><h1>${lab.titulo}</h1><p>${lab.descricao}</p></div>
          <div class="acoes"><a class="botao" href="#/laboratorios">${bruto(icone('seta-esquerda'))}Laboratórios</a>${aulas.map((a) => html`<a class="botao botao-primario" href="#/aula/${a.id}">Aula: ${a.tituloCurto}</a>`)}</div>
        </header>
        <div data-lab><div class="carregando"></div></div>
      </section>`;
    const pararCronometro = iniciarCronometro({ tipo: 'laboratorio', refId: lab.id, disciplina: lab.disciplina, area: lab.area, titulo: lab.titulo });
    const modulo = await lab.carregar();
    const caixa = alvo.querySelector('[data-lab]');
    caixa.innerHTML = '';
    const limpar = modulo.default(caixa);
    return () => { pararCronometro(); limpar?.(); };
  }
  alvo.innerHTML = html`
    <section class="pagina">
      <header class="cabecalho-pagina"><div><p class="sobretitulo">Laboratórios virtuais</p><h1>Mexa, teste e <em>veja acontecer</em></h1>
        <p>Simuladores leves, feitos para celular e computador. Mude os parâmetros e observe o que muda — e o que não muda.</p></div></header>
      ${AREAS.map((a) => {
        const labs = LABORATORIOS.filter((l) => l.area === a.id);
        if (!labs.length) return '';
        return html`<section class="secao" data-area="${a.id}" style="margin-bottom:22px"><div class="titulo-secao"><h2>${a.nome}</h2></div>
          <div class="grade-cartoes">${labs.map((l) => html`<a class="cartao-item" href="#/laboratorios/${l.id}">${bruto(icone('frasco', 'ic-grande'))}<h3>${l.titulo}</h3><p>${l.descricao}</p><div class="cartao-item-rodape"><span>${nomeDisciplina(l.disciplina)}</span></div></a>`)}</div></section>`;
      })}
    </section>`;
}
// RNCWEB
