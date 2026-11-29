// Catálogo dos laboratórios. Cada um é carregado só quando aparece na tela. RNCWEB
const de = (carregarArquivo, nome) => () => carregarArquivo().then((m) => ({ default: m[nome] }));
const mat = () => import('./matematica.js');
const fis = () => import('./fisica.js');
const qb = () => import('./quimica-biologia.js');

export const LABORATORIOS = [
  { id: 'porcentagem', titulo: 'Porcentagem e fator multiplicativo', disciplina: 'matematica', area: 'matematica', descricao: 'Grade de 100%, aumentos e descontos.', carregar: de(mat, 'porcentagem') },
  { id: 'funcao-afim', titulo: 'Função afim', disciplina: 'matematica', area: 'matematica', descricao: 'Inclinação, coeficiente linear e raiz.', carregar: de(mat, 'funcaoAfim') },
  { id: 'funcao-quadratica', titulo: 'Função quadrática', disciplina: 'matematica', area: 'matematica', descricao: 'Parábola, vértice, Δ e raízes.', carregar: de(mat, 'funcaoQuadratica') },
  { id: 'juros', titulo: 'Juros simples × compostos', disciplina: 'matematica', area: 'matematica', descricao: 'Reta contra exponencial.', carregar: de(mat, 'juros') },
  { id: 'estatistica', titulo: 'Medidas estatísticas', disciplina: 'matematica', area: 'matematica', descricao: 'Média, mediana, moda e desvio padrão dos seus dados.', carregar: de(mat, 'estatistica') },
  { id: 'probabilidade', titulo: 'Lei dos grandes números', disciplina: 'matematica', area: 'matematica', descricao: 'Milhares de lançamentos de dado.', carregar: de(mat, 'probabilidade') },
  { id: 'lancamento', titulo: 'Lançamento oblíquo', disciplina: 'fisica', area: 'natureza', descricao: 'Alcance, altura máxima e tempo de voo.', carregar: de(fis, 'lancamento') },
  { id: 'pendulo', titulo: 'Pêndulo simples', disciplina: 'fisica', area: 'natureza', descricao: 'Período e conservação de energia.', carregar: de(fis, 'pendulo') },
  { id: 'plano-inclinado', titulo: 'Plano inclinado', disciplina: 'fisica', area: 'natureza', descricao: 'Decomposição do peso e atrito.', carregar: de(fis, 'planoInclinado') },
  { id: 'circuito', titulo: 'Circuitos e Lei de Ohm', disciplina: 'fisica', area: 'natureza', descricao: 'Resistores em série e em paralelo.', carregar: de(fis, 'circuito') },
  { id: 'ondas', titulo: 'Ondas e interferência', disciplina: 'fisica', area: 'natureza', descricao: 'v = λf e superposição.', carregar: de(fis, 'ondas') },
  { id: 'lentes', titulo: 'Lentes esféricas', disciplina: 'fisica', area: 'natureza', descricao: 'Equação de Gauss e natureza da imagem.', carregar: de(fis, 'lentes') },
  { id: 'gases', titulo: 'Gases ideais', disciplina: 'quimica', area: 'natureza', descricao: 'Pressão, volume e temperatura.', carregar: de(qb, 'gases') },
  { id: 'ph', titulo: 'Titulação e pH', disciplina: 'quimica', area: 'natureza', descricao: 'Ácido forte + base forte.', carregar: de(qb, 'ph') },
  { id: 'genetica', titulo: 'Quadro de Punnett', disciplina: 'biologia', area: 'natureza', descricao: 'Cruzamentos monoíbridos.', carregar: de(qb, 'genetica') },
  { id: 'presa-predador', titulo: 'Presa e predador', disciplina: 'biologia', area: 'natureza', descricao: 'Oscilações de populações.', carregar: de(qb, 'presaPredador') }
];
