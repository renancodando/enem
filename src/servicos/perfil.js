import { obter, salvar } from '../nucleo/banco.js';
import { emitir } from '../nucleo/eventos.js';
import { paraDia } from '../nucleo/util.js';

// o Enem costuma cair no segundo domingo de novembro; é só estimativa até o Inep publicar o edital
export function estimarDataProva(ano) {
  const d = new Date(ano, 10, 1);
  const primeiroDomingo = 1 + ((7 - d.getDay()) % 7);
  return paraDia(new Date(ano, 10, primeiroDomingo + 7));
}

export function proximaEdicao(agora = new Date()) {
  const ano = agora.getFullYear();
  return paraDia(agora) > estimarDataProva(ano) ? ano + 1 : ano;
}

const padrao = () => {
  const ano = proximaEdicao();
  return {
    chave: 'principal',
    nome: '',
    metaAno: ano,
    dataProva: estimarDataProva(ano),
    dataProvaConfirmada: false,
    // minutos por dia da semana, domingo = 0
    minutosPorDia: [60, 120, 120, 120, 120, 120, 90],
    niveis: { linguagens: 3, humanas: 3, natureza: 3, matematica: 3, redacao: 3 },
    metaDiariaMin: 90,
    metaSemanalMin: 600,
    metaMensalMin: 2400,
    curso: '',
    diagnosticoFeito: false,
    criadoEm: Date.now()
  };
};

let cache = null;

export async function obterPerfil() {
  if (cache) return cache;
  const salvo = await obter('perfil', 'principal');
  cache = { ...padrao(), ...salvo };
  if (!salvo) await salvar('perfil', cache);
  return cache;
}

export async function atualizarPerfil(mudancas) {
  const atual = await obterPerfil();
  cache = { ...atual, ...mudancas };
  await salvar('perfil', cache);
  emitir('perfil:atualizado', cache);
  return cache;
}

export const limparCachePerfil = () => { cache = null; };

export const inicialDoNome = (nome) => (nome?.trim()?.[0] ?? 'E').toUpperCase();
// RNCWEB
