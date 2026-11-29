// Questões autorais de Inglês — textos e questões inéditos. RNCWEB
const q = (d) => ({ area: 'linguagens', disciplina: 'ingles', autoral: true, ...d });

export default [
  q({ id: 'in-001', topico: 'in-estrategias', aula: 'in-estrategias', habilidade: 'LC-H5', dificuldade: 1,
    enunciado: `> **Community Garden Opens This Saturday**
> Neighbors turned an empty lot into a garden where anyone can plant vegetables. Tools are free to borrow, and volunteers will teach composting every Sunday morning. "We wanted a place where people actually meet each other," said one of the organizers.

De acordo com o texto, a horta comunitária`,
    alternativas: ['cobra pelo empréstimo de ferramentas.', 'oferece ensino de compostagem aos domingos.', 'foi construída pela prefeitura em um prédio abandonado.', 'é restrita aos organizadores.', 'vende vegetais aos sábados.'], correta: 1,
    resolucao: `“Volunteers will teach composting every Sunday morning” → voluntários ensinarão **compostagem aos domingos de manhã**.`,
    porQue: ['“Tools are free to borrow”: o empréstimo é gratuito.', 'Correta.', 'Foi feita por vizinhos (neighbors) num terreno vazio (empty lot).', '“Anyone can plant”: qualquer pessoa pode plantar.', 'Sábado é a inauguração (opens this Saturday); não há venda.'] }),
  q({ id: 'in-002', topico: 'in-estrategias', aula: 'in-estrategias', habilidade: 'LC-H7', dificuldade: 2,
    enunciado: `> "I don't need to check the news. My group chat tells me everything." — says a character in a cartoon, while reading a message titled "SHOCKING: scientists confirm the moon is made of cheese".

O humor da cena se baseia na crítica`,
    alternativas: ['ao excesso de jornais impressos.', 'à confiança em informações não verificadas compartilhadas em aplicativos de mensagem.', 'à falta de interesse por ciência espacial.', 'ao uso de celulares por idosos.', 'à proibição de grupos de mensagens.'], correta: 1,
    resolucao: `A personagem dispensa as notícias e confia no grupo, que compartilha uma manchete absurda: crítica à **desinformação** e à falta de checagem.`,
    porQue: ['Não há menção a jornais impressos.', 'Correta.', 'A ciência é só o pretexto da notícia falsa.', 'Não há informação sobre a idade da personagem.', 'Não há proibição.'] }),
  q({ id: 'in-003', topico: 'in-estrategias', aula: 'in-estrategias', habilidade: 'LC-H6', dificuldade: 2,
    enunciado: `> Remote work has many advantages. However, some workers say they feel isolated and miss informal conversations with colleagues.

No trecho, a palavra **"However"** introduz uma ideia de`,
    alternativas: ['adição', 'oposição', 'conclusão', 'tempo', 'exemplificação'], correta: 1,
    resolucao: `“However” equivale a “no entanto”: introduz **oposição** às vantagens citadas antes.`,
    porQue: ['Adição seria “moreover” ou “also”.', 'Correta.', 'Conclusão seria “therefore”.', 'Não indica tempo.', 'Exemplificação seria “for example”.'] })
];
