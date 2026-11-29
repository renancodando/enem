// Lista virtualizada de altura fixa por linha: só existe no DOM o que está visível (+ folga). RNCWEB
export function criarListaVirtual(contenedor, { alturaLinha = 76, folga = 6, renderizar, aoClicar }) {
  contenedor.classList.add('lista-virtual');
  contenedor.tabIndex = 0;
  contenedor.innerHTML = '<div class="lista-virtual-trilho" role="list"></div>';
  const trilho = contenedor.firstElementChild;
  let itens = [];
  let quadro = 0;
  let ultimaJanela = '';

  function pintar() {
    quadro = 0;
    const topo = contenedor.scrollTop;
    const altura = contenedor.clientHeight || 600;
    const inicio = Math.max(0, Math.floor(topo / alturaLinha) - folga);
    const fim = Math.min(itens.length, Math.ceil((topo + altura) / alturaLinha) + folga);
    const chave = `${inicio}-${fim}-${itens.length}`;
    if (chave === ultimaJanela) return;
    ultimaJanela = chave;
    let saida = '';
    for (let i = inicio; i < fim; i++) {
      saida += `<div class="lista-virtual-item" role="listitem" style="top:${i * alturaLinha}px;height:${alturaLinha}px" data-i="${i}">${renderizar(itens[i], i)}</div>`;
    }
    trilho.innerHTML = saida;
  }

  const agendar = () => { if (!quadro) quadro = requestAnimationFrame(pintar); };
  contenedor.addEventListener('scroll', agendar, { passive: true });
  const ro = new ResizeObserver(() => { ultimaJanela = ''; agendar(); });
  ro.observe(contenedor);
  const clique = (e) => {
    const linha = e.target.closest('[data-i]');
    if (linha && aoClicar) aoClicar(itens[Number(linha.dataset.i)], Number(linha.dataset.i), e);
  };
  contenedor.addEventListener('click', clique);

  return {
    definir(novos) {
      itens = novos;
      trilho.style.height = `${itens.length * alturaLinha}px`;
      ultimaJanela = '';
      pintar();
    },
    rolarAte(i) { contenedor.scrollTop = Math.max(0, i * alturaLinha - alturaLinha * 2); },
    atualizar() { ultimaJanela = ''; pintar(); },
    destruir() {
      cancelAnimationFrame(quadro);
      ro.disconnect();
      contenedor.removeEventListener('scroll', agendar);
      contenedor.removeEventListener('click', clique);
    }
  };
}
