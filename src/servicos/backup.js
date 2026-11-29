import { exportarTudo, importarTudo, apagarTudo, LOJAS } from '../nucleo/banco.js';
import { limparCachePerfil } from './perfil.js';

export const FORMATO_BACKUP = 'enem-uniao-backup';

export async function gerarBackup() {
  return { formato: FORMATO_BACKUP, versao: 1, geradoEm: new Date().toISOString(), dados: await exportarTudo() };
}

// valida antes de apagar qualquer coisa: arquivo errado não pode destruir o progresso atual
export function validarBackup(obj) {
  if (!obj || typeof obj !== 'object') throw new Error('Arquivo não é um backup válido.');
  if (obj.formato !== FORMATO_BACKUP) throw new Error('Este arquivo não foi gerado pela plataforma.');
  if (obj.versao > 1) throw new Error('Backup de uma versão mais nova da plataforma. Atualize a página e tente de novo.');
  if (!obj.dados || typeof obj.dados !== 'object') throw new Error('Backup sem dados.');
  for (const [nome, valor] of Object.entries(obj.dados)) {
    if (!(nome in LOJAS)) throw new Error(`Seção desconhecida no backup: ${nome}`);
    if (!Array.isArray(valor)) throw new Error(`Seção corrompida no backup: ${nome}`);
    const chave = LOJAS[nome].keyPath;
    if (valor.some((v) => !v || typeof v !== 'object' || (v[chave] == null && !LOJAS[nome].autoIncrement))) throw new Error(`Registros inválidos em: ${nome}`);
  }
  return true;
}

export async function restaurarBackup(obj) {
  validarBackup(obj);
  await importarTudo(obj.dados);
  limparCachePerfil();
}

export async function apagarProgresso() {
  await apagarTudo();
  limparCachePerfil();
}
// RNCWEB
