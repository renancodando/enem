import '../estilos/paginas.css';
import '../estilos/ferramentas.css';
import { html, bruto } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { INDICE } from '../conteudo/indice.gerado.js';

export const FERRAMENTAS = [
  { id: 'tabela-periodica', titulo: 'Tabela periódica interativa', texto: 'Os 118 elementos, com família, período, massa e distribuição eletrônica.', icone: 'atomo', area: 'natureza', carregar: () => import('../ferramentas/tabela-periodica.js') },
  { id: 'calculadora', titulo: 'Calculadora científica', texto: 'Potências, raízes, logaritmos, trigonometria e histórico.', icone: 'calculadora', area: 'matematica', carregar: () => import('../ferramentas/calculadora.js') },
  { id: 'graficos', titulo: 'Construtor de gráficos', texto: 'Digite funções e veja o gráfico com zoom e tabela de valores.', icone: 'grafico', area: 'matematica', carregar: () => import('../ferramentas/graficos.js') },
  { id: 'formulario', titulo: 'Formulário', texto: 'Fórmulas essenciais de Matemática, Física e Química com explicação.', icone: 'sigma', area: 'matematica', carregar: () => import('../ferramentas/formulario.js') },
  { id: 'glossario', titulo: 'Glossário multidisciplinar', texto: 'Termos que mais aparecem na prova, explicados sem enrolação.', icone: 'livros', area: 'linguagens', carregar: () => import('../ferramentas/glossario.js') },
  { id: 'linha-do-tempo', titulo: 'Linha do tempo histórica', texto: 'Brasil e mundo lado a lado, da Antiguidade aos dias de hoje.', icone: 'linha', area: 'humanas', carregar: () => import('../ferramentas/linha-tempo.js') },
  { id: 'mapa-brasil', titulo: 'Mapa interativo do Brasil', texto: 'Estados, regiões, capitais, população e biomas em cartograma.', icone: 'mapa', area: 'humanas', carregar: () => import('../ferramentas/mapa-brasil.js') },
  { id: 'anotacoes', titulo: 'Bloco de anotações', texto: 'Suas anotações, ligadas às aulas, com busca e salvamento automático.', icone: 'nota', area: 'linguagens', carregar: () => import('../ferramentas/anotacoes.js') },
  { id: 'pomodoro', titulo: 'Pomodoro e modo foco', texto: 'Blocos de concentração com pausas e registro honesto do tempo.', icone: 'relogio', area: 'redacao', carregar: () => import('../ferramentas/pomodoro.js') },
  { id: 'biblioteca', titulo: 'Biblioteca de materiais', texto: 'Fontes oficiais e gratuitas confiáveis para aprofundar.', icone: 'pasta', area: 'humanas', carregar: () => import('../ferramentas/biblioteca.js') }
];

export default async function montar(alvo, { params, consulta }) {
  const ferramenta = FERRAMENTAS.find((f) => f.id === params.ferramenta);
  if (ferramenta) {
    alvo.innerHTML = html`
      <section class="pagina pagina-ferramenta" data-area="${ferramenta.area}">
        <header class="cabecalho-pagina">
          <div><p class="sobretitulo">Materiais extras</p><h1>${ferramenta.titulo}</h1><p>${ferramenta.texto}</p></div>
          <a class="botao" href="#/materiais">${bruto(icone('seta-esquerda'))}Todas as ferramentas</a>
        </header>
        <div data-ferramenta><div class="carregando"></div></div>
      </section>`;
    const modulo = await ferramenta.carregar();
    return modulo.default(alvo.querySelector('[data-ferramenta]'), { consulta });
  }
  alvo.innerHTML = html`
    <section class="pagina">
      <header class="cabecalho-pagina"><div><p class="sobretitulo">Materiais extras</p><h1>Ferramentas de <em>estudo</em></h1>
        <p>Tudo roda no seu navegador e funciona offline depois do primeiro acesso.</p></div></header>
      <div class="grade-cartoes">
        ${FERRAMENTAS.map((f) => html`<a class="cartao-item" data-area="${f.area}" href="#/materiais/${f.id}">${bruto(icone(f.icone, 'ic-grande'))}<h3>${f.titulo}</h3><p>${f.texto}</p></a>`)}
        <a class="cartao-item" data-area="natureza" href="#/laboratorios">${bruto(icone('frasco', 'ic-grande'))}<h3>Laboratórios virtuais (${INDICE.totais.laboratorios})</h3><p>Simuladores de Matemática, Física, Química e Biologia.</p></a>
      </div>
    </section>`;
}
// RNCWEB
