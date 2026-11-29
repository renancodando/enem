import './estilos/global.css';
import { injetarIcones } from './nucleo/icones.js';
import { aplicarPreferencias, medirCapacidade } from './nucleo/preferencias.js';
import { iniciarRoteador } from './nucleo/roteador.js';
import { iniciarCasca } from './componentes/casca.js';
import { avisar } from './nucleo/interface.js';

aplicarPreferencias();
injetarIcones();
iniciarCasca();
iniciarRoteador(document.getElementById('conteudo'));

document.addEventListener('visibilitychange', () => {
  document.documentElement.toggleAttribute('data-oculto', document.hidden);
});

addEventListener('load', () => setTimeout(medirCapacidade, 800), { once: true });
addEventListener('offline', () => avisar('Você está offline. O que já foi baixado continua funcionando.'));
addEventListener('online', () => avisar('Conexão de volta.', { tipo: 'sucesso', duracao: 2500 }));

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  addEventListener('load', async () => {
    try {
      const registro = await navigator.serviceWorker.register('./sw.js');
      registro.addEventListener('updatefound', () => {
        const novo = registro.installing;
        novo?.addEventListener('statechange', () => {
          if (novo.state === 'installed' && navigator.serviceWorker.controller) {
            avisar('Nova versão da plataforma disponível.', {
              duracao: 15000,
              acao: { rotulo: 'Atualizar', fn: () => novo.postMessage('ativar') }
            });
          }
        });
      });
      let recarregou = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (recarregou) return;
        recarregou = true;
        location.reload();
      });
    } catch (erro) {
      console.warn('Service worker não registrado', erro);
    }
  });
}
// RNCWEB
