// Biblioteca: só fontes públicas, gratuitas e estáveis. RNCWEB
import { html, bruto } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';

const FONTES = [
  ['Oficial', 'Provas e gabaritos do Enem (Inep)', 'Todas as edições, cadernos de questões e gabaritos oficiais.', 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos'],
  ['Oficial', 'Matriz de Referência do Enem (PDF)', 'Competências e habilidades cobradas em cada área.', 'https://download.inep.gov.br/download/enem/matriz_referencia.pdf'],
  ['Oficial', 'Documentos do Enem (Inep)', 'Cartilha do participante da redação, editais e outros documentos.', 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/outros-documentos'],
  ['Oficial', 'Base Nacional Comum Curricular', 'Aprendizagens essenciais da educação básica.', 'https://basenacionalcomum.mec.gov.br'],
  ['Legislação', 'Constituição Federal de 1988 (Planalto)', 'Texto integral e atualizado — repertório para a redação.', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'],
  ['Dados', 'IBGE Educa', 'Dados do Brasil explicados para estudantes: população, território, economia.', 'https://educa.ibge.gov.br'],
  ['Leitura', 'Domínio Público', 'Biblioteca digital do governo com obras literárias em domínio público.', 'http://www.dominiopublico.gov.br'],
  ['Matemática', 'Portal da OBMEP', 'Videoaulas e materiais gratuitos de Matemática do ensino fundamental ao médio.', 'https://portaldaobmep.impa.br'],
  ['Ciências', 'Simulações PhET (Universidade do Colorado)', 'Simulações interativas gratuitas de Física, Química e Biologia, em português.', 'https://phet.colorado.edu/pt_BR/'],
  ['Geral', 'Khan Academy em português', 'Cursos gratuitos com exercícios, principalmente de Matemática.', 'https://pt.khanacademy.org']
];

export default function montar(caixa) {
  caixa.innerHTML = html`
    <p class="nota-honesta">${bruto(icone('info'))}<span>Links externos abrem em nova aba e exigem internet. Selecionamos apenas fontes públicas ou de instituições educacionais, todas gratuitas.</span></p>
    <div class="grade-cartoes">${FONTES.map(([tipo, titulo, texto, url]) => html`
      <a class="cartao-item" href="${url}" target="_blank" rel="noopener noreferrer">
        <span class="etiqueta etiqueta-neutra" style="justify-self:start">${tipo}</span><h3>${titulo}</h3><p>${texto}</p>
        <div class="cartao-item-rodape">${bruto(icone('link'))}<span>${new URL(url).hostname}</span></div>
      </a>`)}</div>`;
}
