# Coleta os links oficiais de provas e gabaritos do Enem nas páginas do Inep e gera src/conteudo/acervo-inep.js. RNCWEB
# Uso: python3 scripts/coletar-acervo-inep.py   (precisa de internet; o resultado fica versionado no repositório)
import re, json, html, subprocess, datetime
BASE = 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/'
limpar = lambda t: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', t))).strip(' –-')
acervo = {}
for ano in range(1998, datetime.date.today().year + 1):
    pagina = subprocess.run(['curl', '-s', '-A', 'Mozilla/5.0', '--max-time', '40', f'{BASE}{ano}'], capture_output=True, text=True).stdout
    corpo = pagina[pagina.find('id="content-core"'):]
    corpo = corpo[:corpo.find('id="viewlet-below-content"')] if 'viewlet-below-content' in corpo else corpo
    grupos, aplicacao, atual = [], '', None
    for m in re.finditer(r'<h[2-4][^>]*>(.*?)</h[2-4]>|<p[^>]*>(.*?)</p>|<a[^>]*href="(https?://download\.inep\.gov\.br[^"]+)"[^>]*>(.*?)</a>', corpo, re.S):
        if m.group(1) is not None:
            aplicacao = limpar(m.group(1)); continue
        if m.group(2) is not None:
            t = limpar(m.group(2))
            if t and 'download.inep' not in m.group(2):
                atual = {'aplicacao': aplicacao, 'caderno': t, 'arquivos': []}; grupos.append(atual)
            continue
        url, rotulo = m.group(3), limpar(m.group(4)) or 'Arquivo'
        if atual is None:
            atual = {'aplicacao': aplicacao, 'caderno': 'Arquivos', 'arquivos': []}; grupos.append(atual)
        atual['arquivos'].append({'rotulo': rotulo, 'url': url.replace('http://', 'https://')})
    grupos = [g for g in grupos if g['arquivos']]
    if grupos:
        acervo[ano] = grupos
    print(ano, len(grupos), sum(len(g['arquivos']) for g in grupos))
texto = '// Gerado por scripts/coletar-acervo-inep.py a partir das páginas oficiais do Inep. Não edite à mão. RNCWEB\n'
texto += f"export const COLETADO_EM = '{datetime.date.today().isoformat()}';\n"
texto += 'export const ACERVO = ' + json.dumps(acervo, ensure_ascii=False) + ';\n'
open('src/conteudo/acervo-inep.js', 'w', encoding='utf-8').write(texto)
