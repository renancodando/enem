import { abrirDialogo, avisar } from '../nucleo/interface.js';
import { escapar } from '../nucleo/html.js';
import { obterPerfil, atualizarPerfil, estimarDataProva, proximaEdicao } from '../servicos/perfil.js';
import { regenerarPlano } from '../servicos/plano.js';
import { formatarData, diferencaDias, hoje } from '../nucleo/util.js';

export async function abrirDialogoMeta() {
  const p = await obterPerfil();
  const base = proximaEdicao();
  const anos = [base, base + 1, base + 2];
  const { valor, dados } = await abrirDialogo({
    titulo: 'Minha meta',
    corpo: `
      <label class="campo"><span>Como quer ser chamado(a)? (opcional)</span>
        <input class="entrada" name="nome" maxlength="40" value="${escapar(p.nome)}" autocomplete="given-name"></label>
      <div class="grade-filtros">
        <label class="campo"><span>Edição do Enem</span>
          <select class="selecao" name="metaAno">${anos.map((a) => `<option ${a === p.metaAno ? 'selected' : ''}>${a}</option>`).join('')}</select></label>
        <label class="campo"><span>Data do 1º dia de prova</span>
          <input class="entrada" type="date" name="dataProva" value="${p.dataProva}" min="${hoje()}"></label>
      </div>
      <label style="display:flex;gap:10px;align-items:center;font-size:.86rem;color:var(--texto-2)">
        <input type="checkbox" name="confirmada" ${p.dataProvaConfirmada ? 'checked' : ''}> A data já foi confirmada no edital do Inep</label>
      <p class="nota-honesta" data-nota-data style="margin:0">Enquanto o edital não sai, usamos uma estimativa (segundo domingo de novembro). Ajuste assim que o Inep publicar.</p>
      <div class="grade-filtros">
        <label class="campo"><span>Meta diária (minutos)</span>
          <input class="entrada" type="number" name="metaDiariaMin" min="10" max="720" step="5" value="${p.metaDiariaMin}"></label>
        <label class="campo"><span>Curso que você quer (opcional)</span>
          <input class="entrada" name="curso" maxlength="60" value="${escapar(p.curso)}" placeholder="Ex.: Enfermagem"></label>
      </div>`,
    acoes: [
      { rotulo: 'Cancelar', valor: 'cancelar', tipo: 'cancelar', classe: 'botao-fantasma' },
      { rotulo: 'Salvar meta', valor: 'salvar', classe: 'botao-primario', icone: 'check' }
    ],
    aoMontar(d) {
      const ano = d.querySelector('[name="metaAno"]');
      const data = d.querySelector('[name="dataProva"]');
      ano.addEventListener('change', () => { data.value = estimarDataProva(Number(ano.value)); });
    }
  });
  if (valor !== 'salvar') return;
  const metaDiariaMin = Math.max(10, Math.min(720, Number(dados.metaDiariaMin) || 90));
  const mudouData = dados.dataProva !== p.dataProva;
  await atualizarPerfil({
    nome: dados.nome.trim(),
    metaAno: Number(dados.metaAno),
    dataProva: dados.dataProva || estimarDataProva(Number(dados.metaAno)),
    dataProvaConfirmada: dados.confirmada === 'on',
    metaDiariaMin,
    metaSemanalMin: metaDiariaMin * 6,
    metaMensalMin: metaDiariaMin * 26,
    curso: dados.curso.trim()
  });
  if (mudouData) await regenerarPlano({ forcar: true });
  const faltam = diferencaDias(hoje(), dados.dataProva);
  avisar(`Meta salva: Enem ${dados.metaAno}. ${faltam > 0 ? `Faltam ${faltam} dias até ${formatarData(dados.dataProva)}.` : ''}`, { tipo: 'sucesso' });
}
// RNCWEB
