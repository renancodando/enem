// Estrutura das áreas do Enem conforme a Matriz de Referência do Inep. RNCWEB
export const AREAS = [
  {
    id: 'linguagens', sigla: 'LC', nome: 'Linguagens', nomeCompleto: 'Linguagens, Códigos e suas Tecnologias', icone: 'livro-aberto', tom: 'ciano',
    descricao: 'Português, Literatura, Inglês, Espanhol, Artes e Educação Física',
    disciplinas: ['portugues', 'literatura', 'ingles', 'espanhol', 'artes', 'educacao-fisica', 'tic'], dia: 1, questoesProva: 45
  },
  {
    id: 'humanas', sigla: 'CH', nome: 'Humanas', nomeCompleto: 'Ciências Humanas e suas Tecnologias', icone: 'templo', tom: 'laranja',
    descricao: 'História, Geografia, Filosofia, Sociologia, Economia e Política',
    disciplinas: ['historia', 'geografia', 'filosofia', 'sociologia'], dia: 1, questoesProva: 45
  },
  {
    id: 'natureza', sigla: 'CN', nome: 'Natureza', nomeCompleto: 'Ciências da Natureza e suas Tecnologias', icone: 'folha', tom: 'ciano',
    descricao: 'Biologia, Química e Física',
    disciplinas: ['biologia', 'quimica', 'fisica'], dia: 2, questoesProva: 45
  },
  {
    id: 'matematica', sigla: 'MT', nome: 'Matemática', nomeCompleto: 'Matemática e suas Tecnologias', icone: 'sigma', tom: 'laranja',
    descricao: 'Aritmética, Álgebra, Geometria, Funções, Estatística e mais',
    disciplinas: ['matematica'], dia: 2, questoesProva: 45
  },
  {
    id: 'redacao', sigla: 'RD', nome: 'Redação', nomeCompleto: 'Redação', icone: 'caneta', tom: 'ciano',
    descricao: 'Estrutura, competências, repertório, temas e correções',
    disciplinas: ['redacao'], dia: 1, questoesProva: 0
  }
];

export const DISCIPLINAS = {
  portugues: { nome: 'Português', area: 'linguagens', icone: 'texto' },
  literatura: { nome: 'Literatura', area: 'linguagens', icone: 'livros' },
  ingles: { nome: 'Inglês', area: 'linguagens', icone: 'idioma' },
  espanhol: { nome: 'Espanhol', area: 'linguagens', icone: 'idioma' },
  artes: { nome: 'Artes', area: 'linguagens', icone: 'paleta' },
  'educacao-fisica': { nome: 'Educação Física', area: 'linguagens', icone: 'corpo' },
  tic: { nome: 'Tecnologias da Informação', area: 'linguagens', icone: 'chip' },
  historia: { nome: 'História', area: 'humanas', icone: 'ampulheta' },
  geografia: { nome: 'Geografia', area: 'humanas', icone: 'globo' },
  filosofia: { nome: 'Filosofia', area: 'humanas', icone: 'lampada' },
  sociologia: { nome: 'Sociologia', area: 'humanas', icone: 'usuario' },
  biologia: { nome: 'Biologia', area: 'natureza', icone: 'dna' },
  quimica: { nome: 'Química', area: 'natureza', icone: 'frasco' },
  fisica: { nome: 'Física', area: 'natureza', icone: 'atomo' },
  matematica: { nome: 'Matemática', area: 'matematica', icone: 'sigma' },
  redacao: { nome: 'Redação', area: 'redacao', icone: 'caneta' }
};

export const areaPorId = (id) => AREAS.find((a) => a.id === id);
export const nomeDisciplina = (id) => DISCIPLINAS[id]?.nome ?? id;
export const areaDaDisciplina = (id) => DISCIPLINAS[id]?.area;

export const DIFICULDADES = { 1: 'Fácil', 2: 'Média', 3: 'Difícil' };

export const FONTE_INEP = {
  matriz: 'https://download.inep.gov.br/download/enem/matriz_referencia.pdf',
  provas: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos',
  cartilha: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/outros-documentos'
};
