// Mapas mentais de Matemática e Ciências da Natureza. RNCWEB
// n(rótulo, filhos?, nota?) — strings soltas viram folhas
const n = (rotulo, filhos = [], nota) => ({ rotulo, nota, filhos: filhos.map((f) => (typeof f === 'string' ? { rotulo: f, filhos: [] } : f)) });

export default [
  { id: 'mapa-porcentagem', titulo: 'Porcentagem', disciplina: 'matematica', area: 'matematica', aula: 'mt-porcentagem',
    raiz: n('Porcentagem', [
      n('Conceito', ['“a cada 100”', 'fração com denominador 100', 'decimal: vírgula 2 casas à esquerda']),
      n('Cálculo', ['parte = p/100 × todo', 'taxa = parte ÷ todo', 'decompor: 10%, 5%, 1%']),
      n('Fator multiplicativo', ['aumento: 1 + i', 'desconto: 1 − i', 'valor anterior: dividir pelo fator']),
      n('Sucessivos', ['multiplicar fatores', '20% + 20% = 44%', 'aumento seguido de desconto igual ≠ original']),
      n('Variação', ['pontos percentuais', 'variação relativa = Δ ÷ inicial'])
    ]) },
  { id: 'mapa-funcoes', titulo: 'Funções afim e quadrática', disciplina: 'matematica', area: 'matematica', aula: 'mt-funcao-afim',
    raiz: n('Funções', [
      n('Afim f(x) = ax + b', ['a: taxa de variação', 'b: valor inicial', 'gráfico: reta', 'raiz: −b/a', 'comparar planos: igualar']),
      n('Quadrática ax² + bx + c', ['parábola', 'a > 0 mínimo / a < 0 máximo', 'Δ = b² − 4ac', 'vértice: −b/2a', 'lucro, área e altura máximos']),
      n('Leitura de gráficos', ['crescente/decrescente', 'interseções com eixos', 'taxa de variação'])
    ]) },
  { id: 'mapa-estatistica-prob', titulo: 'Estatística e probabilidade', disciplina: 'matematica', area: 'matematica', aula: 'mt-estatistica',
    raiz: n('Estatística e probabilidade', [
      n('Tendência central', ['média: sensível a extremos', 'mediana: valor do meio', 'moda: mais frequente', 'média ponderada']),
      n('Dispersão', ['amplitude', 'desvio padrão: regularidade']),
      n('Probabilidade', ['favoráveis ÷ possíveis', '“e”: multiplica (independentes)', '“ou”: soma (exclusivos)', 'pelo menos um: 1 − P(nenhum)', 'sem reposição muda o total'])
    ]) },
  { id: 'mapa-financeira', titulo: 'Matemática financeira', disciplina: 'matematica', area: 'matematica', aula: 'mt-financeira',
    raiz: n('Juros', [
      n('Simples', ['J = C·i·t', 'crescimento linear', 'juros sobre o capital inicial']),
      n('Compostos', ['M = C(1 + i)^t', 'crescimento exponencial', 'juros sobre juros', 'cartão de crédito']),
      n('Decisões', ['taxa embutida no parcelamento', 'mesma unidade de tempo', 'à vista × a prazo'])
    ]) },
  { id: 'mapa-mecanica', titulo: 'Mecânica', disciplina: 'fisica', area: 'natureza', aula: 'fi-dinamica',
    raiz: n('Mecânica', [
      n('Cinemática', ['v = Δs/Δt', 'MU: s = s₀ + vt', 'MUV: a constante', 'Torricelli', 'km/h ÷ 3,6 = m/s']),
      n('Leis de Newton', ['1ª: inércia', '2ª: F = m·a', '3ª: ação e reação em corpos diferentes']),
      n('Forças', ['peso P = mg', 'normal', 'atrito μN']),
      n('Energia', ['Ec = mv²/2', 'Ep = mgh', 'conservação', 'potência = E/t', 'rendimento < 100%'])
    ]) },
  { id: 'mapa-eletricidade-ondas', titulo: 'Eletricidade e ondas', disciplina: 'fisica', area: 'natureza', aula: 'fi-eletrodinamica',
    raiz: n('Eletricidade e ondas', [
      n('Eletrodinâmica', ['U = R·i', 'P = U·i = U²/R', 'E = P·t (kWh)', 'série: mesma corrente', 'paralelo: mesma tensão', 'disjuntor']),
      n('Ondas', ['transportam energia', 'v = λ·f', 'mecânicas × eletromagnéticas', 'espectro: + frequência, + energia']),
      n('Fenômenos', ['reflexão', 'refração', 'difração', 'interferência', 'ressonância'])
    ]) },
  { id: 'mapa-quimica-geral', titulo: 'Química quantitativa', disciplina: 'quimica', area: 'natureza', aula: 'qu-estequiometria',
    raiz: n('Química quantitativa', [
      n('Mol', ['6,02 × 10²³', 'n = m/M', 'massa molar']),
      n('Estequiometria', ['equação balanceada = receita', 'dado → mol → proporção → unidade', 'pureza, rendimento, limitante']),
      n('Soluções', ['C = m/V', 'M = n/V', 'diluição C₁V₁ = C₂V₂', 'ppm']),
      n('pH', ['pH = −log[H⁺]', 'fator 10 por unidade', 'chuva ácida', 'calagem'])
    ]) },
  { id: 'mapa-organica', titulo: 'Funções orgânicas', disciplina: 'quimica', area: 'natureza', aula: 'qu-organica-base',
    raiz: n('Química orgânica', [
      n('Carbono', ['tetravalente', 'forma cadeias']),
      n('Cadeias', ['aberta/fechada', 'normal/ramificada', 'saturada/insaturada', 'homogênea/heterogênea']),
      n('Funções', ['hidrocarboneto: C e H', 'álcool: –OH', 'ácido carboxílico: –COOH', 'éster: –COO–', 'cetona: C=O', 'amina: N'])
    ]) },
  { id: 'mapa-ecologia', titulo: 'Ecologia', disciplina: 'biologia', area: 'natureza', aula: 'bi-ecologia',
    raiz: n('Ecologia', [
      n('Níveis tróficos', ['produtores', 'consumidores', 'decompositores']),
      n('Energia e matéria', ['energia flui (≈ 10%)', 'matéria circula', 'biomagnificação']),
      n('Relações', ['mutualismo', 'comensalismo', 'predação', 'parasitismo', 'competição']),
      n('Populações', ['presa-predador', 'espécies invasoras', 'controle biológico'])
    ]) },
  { id: 'mapa-genetica-celula', titulo: 'Célula, genética e imunidade', disciplina: 'biologia', area: 'natureza', aula: 'bi-genetica',
    raiz: n('Biologia celular e genética', [
      n('Célula', ['procarionte × eucarionte', 'mitocôndria: ATP', 'cloroplasto: fotossíntese', 'osmose']),
      n('Genética', ['gene e alelo', 'Aa × Aa → 3:1', 'heredogramas', 'ligada ao X']),
      n('Imunidade', ['inata e adaptativa', 'anticorpos', 'vacina: ativa', 'soro: passiva', 'imunidade coletiva'])
    ]) }
];
