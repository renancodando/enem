import { describe, it, expect } from 'vitest';
import { salvar, obter, todos, remover, contar, exportarTudo, importarTudo } from '../src/nucleo/banco.js';
import { validarBackup, FORMATO_BACKUP } from '../src/servicos/backup.js';

describe('IndexedDB e backup', () => {
  it('salva, lê, filtra por índice e remove', async () => {
    await salvar('plano', { id: 'p1', data: '2027-01-01', titulo: 'A' });
    await salvar('plano', { id: 'p2', data: '2027-01-05', titulo: 'B' });
    expect((await obter('plano', 'p1')).titulo).toBe('A');
    const intervalo = await todos('plano', { indice: 'data', de: '2027-01-02', ate: '2027-01-10' });
    expect(intervalo.map((i) => i.id)).toEqual(['p2']);
    await remover('plano', 'p1');
    expect(await contar('plano')).toBe(1);
  });

  it('exporta e importa tudo sem perder registros', async () => {
    await salvar('anotacoes', { id: 'n1', texto: 'olá' });
    const dump = await exportarTudo();
    await importarTudo({ anotacoes: [{ id: 'n2', texto: 'outro' }] });
    expect(await obter('anotacoes', 'n1')).toBeUndefined();
    await importarTudo(dump);
    expect((await obter('anotacoes', 'n1')).texto).toBe('olá');
  });

  it('recusa backups inválidos antes de apagar qualquer coisa', () => {
    expect(() => validarBackup({ formato: 'outro' })).toThrow();
    expect(() => validarBackup({ formato: FORMATO_BACKUP, versao: 1, dados: { lojaFalsa: [] } })).toThrow();
    expect(() => validarBackup({ formato: FORMATO_BACKUP, versao: 1, dados: { plano: [{ titulo: 'sem id' }] } })).toThrow();
    expect(validarBackup({ formato: FORMATO_BACKUP, versao: 1, dados: { plano: [{ id: 'x' }] } })).toBe(true);
  });
});
// RNCWEB
