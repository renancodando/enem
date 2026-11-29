// Cartograma em grade dos estados (cada UF ocupa uma célula na posição aproximada). Formato honesto: não é mapa em escala. RNCWEB
import { html, $ } from '../nucleo/html.js';
import { formatarNumero } from '../nucleo/util.js';

// [sigla, nome, capital, região, população Censo 2022 (IBGE), bioma predominante, coluna, linha]
const UFS = [
  ['RR', 'Roraima', 'Boa Vista', 'Norte', 636707, 'Amazônia', 3, 1], ['AP', 'Amapá', 'Macapá', 'Norte', 733759, 'Amazônia', 5, 1],
  ['AM', 'Amazonas', 'Manaus', 'Norte', 3941613, 'Amazônia', 2, 2], ['PA', 'Pará', 'Belém', 'Norte', 8120131, 'Amazônia', 4, 2],
  ['MA', 'Maranhão', 'São Luís', 'Nordeste', 6776699, 'Cerrado', 5, 2], ['CE', 'Ceará', 'Fortaleza', 'Nordeste', 8794957, 'Caatinga', 6, 2],
  ['RN', 'Rio Grande do Norte', 'Natal', 'Nordeste', 3302729, 'Caatinga', 7, 2], ['AC', 'Acre', 'Rio Branco', 'Norte', 830018, 'Amazônia', 1, 3],
  ['RO', 'Rondônia', 'Porto Velho', 'Norte', 1581196, 'Amazônia', 2, 3], ['TO', 'Tocantins', 'Palmas', 'Norte', 1511460, 'Cerrado', 4, 3],
  ['PI', 'Piauí', 'Teresina', 'Nordeste', 3271199, 'Caatinga', 5, 3], ['PB', 'Paraíba', 'João Pessoa', 'Nordeste', 3974687, 'Caatinga', 7, 3],
  ['PE', 'Pernambuco', 'Recife', 'Nordeste', 9058931, 'Caatinga', 6, 3], ['MT', 'Mato Grosso', 'Cuiabá', 'Centro-Oeste', 3658649, 'Amazônia', 3, 4],
  ['BA', 'Bahia', 'Salvador', 'Nordeste', 14141626, 'Caatinga', 5, 4], ['AL', 'Alagoas', 'Maceió', 'Nordeste', 3127683, 'Mata Atlântica', 7, 4],
  ['SE', 'Sergipe', 'Aracaju', 'Nordeste', 2210004, 'Mata Atlântica', 6, 4], ['GO', 'Goiás', 'Goiânia', 'Centro-Oeste', 7056495, 'Cerrado', 4, 4],
  ['DF', 'Distrito Federal', 'Brasília', 'Centro-Oeste', 2817381, 'Cerrado', 4, 5], ['MS', 'Mato Grosso do Sul', 'Campo Grande', 'Centro-Oeste', 2757013, 'Cerrado', 3, 5],
  ['MG', 'Minas Gerais', 'Belo Horizonte', 'Sudeste', 20539989, 'Cerrado', 5, 5], ['ES', 'Espírito Santo', 'Vitória', 'Sudeste', 3833712, 'Mata Atlântica', 6, 5],
  ['SP', 'São Paulo', 'São Paulo', 'Sudeste', 44411238, 'Mata Atlântica', 4, 6], ['RJ', 'Rio de Janeiro', 'Rio de Janeiro', 'Sudeste', 16055174, 'Mata Atlântica', 5, 6],
  ['PR', 'Paraná', 'Curitiba', 'Sul', 11444380, 'Mata Atlântica', 4, 7], ['SC', 'Santa Catarina', 'Florianópolis', 'Sul', 7610361, 'Mata Atlântica', 4, 8],
  ['RS', 'Rio Grande do Sul', 'Porto Alegre', 'Sul', 10882965, 'Pampa', 3, 9]
];

const CORES_REGIAO = { Norte: '#2fd3c1', Nordeste: '#f59a36', 'Centro-Oeste': '#ffd166', Sudeste: '#6fc8f2', Sul: '#45d98f' };
const CORES_BIOMA = { 'Amazônia': '#1f9d64', Cerrado: '#d9a441', Caatinga: '#c77b3a', 'Mata Atlântica': '#2fd3c1', Pampa: '#9ccf6a', Pantanal: '#6fc8f2' };

export default function montar(caixa) {
  const maxPop = Math.max(...UFS.map((u) => u[4]));
  caixa.innerHTML = html`
    <div class="barra-filtros"><label class="campo"><span>Colorir por</span><select class="selecao" data-modo><option value="regiao">Região</option><option value="populacao">População (Censo 2022)</option><option value="bioma">Bioma predominante</option></select></label></div>
    <div class="cartograma-e-info">
      <div class="cartograma" role="list" aria-label="Cartograma dos estados brasileiros">
        ${UFS.map((u) => html`<button type="button" class="uf" role="listitem" data-uf="${u[0]}" style="grid-column:${u[6]};grid-row:${u[7]}" aria-label="${u[1]}">${u[0]}</button>`)}
      </div>
      <div class="cartao" data-info><p class="secao-intro">Toque num estado para ver capital, região, população e bioma.</p></div>
    </div>
    <div class="legenda" data-legenda></div>
    <p class="nota-honesta">Cartograma: cada estado é um quadrado na posição aproximada; tamanhos e formas não estão em escala. População: Censo Demográfico 2022 (IBGE). Bioma predominante é uma simplificação — vários estados têm mais de um bioma (o Pantanal, por exemplo, está em MT e MS).</p>`;
  const pintar = () => {
    const modo = $('[data-modo]', caixa).value;
    for (const b of caixa.querySelectorAll('.uf')) {
      const u = UFS.find((x) => x[0] === b.dataset.uf);
      b.style.background = modo === 'regiao' ? CORES_REGIAO[u[3]] : modo === 'bioma' ? CORES_BIOMA[u[5]] : `rgba(47, 211, 193, ${.12 + .88 * Math.sqrt(u[4] / maxPop)})`;
    }
    $('[data-legenda]', caixa).innerHTML = modo === 'populacao'
      ? '<span>menor população</span><i style="background:rgba(47,211,193,.15);width:60px"></i><i style="background:#2fd3c1;width:60px"></i><span>maior</span>'
      : Object.entries(modo === 'regiao' ? CORES_REGIAO : CORES_BIOMA).map(([k, c]) => `<span><i style="background:${c}"></i>${k}</span>`).join('');
  };
  caixa.addEventListener('input', pintar);
  caixa.addEventListener('click', (e) => {
    const b = e.target.closest('.uf');
    if (!b) return;
    const u = UFS.find((x) => x[0] === b.dataset.uf);
    caixa.querySelectorAll('.uf').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    $('[data-info]', caixa).innerHTML = html`<h3>${u[1]} (${u[0]})</h3><dl class="dados-elemento"><div><dt>Capital</dt><dd>${u[2]}</dd></div><div><dt>Região</dt><dd>${u[3]}</dd></div><div><dt>População (Censo 2022)</dt><dd>${formatarNumero(u[4])} hab.</dd></div><div><dt>Bioma predominante</dt><dd>${u[5]}</dd></div></dl>`;
  });
  pintar();
}
