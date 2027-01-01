# paixaoclassicos-site

Site do app Paixão.Clássicos (GitHub Pages, paixaoclassicos.com.br). Site estático: sem servidor, sem cadastro, sem cookie e sem rastreador.

- `/` divulgação do app
- `/privacidade/` política de privacidade
- `/carro/` ficha aberta pelo QR code dos carros (não mudar o endereço)

## Links: assets/config.js

Preencha entre as aspas, sempre com o endereço completo começando por `https://`. Vazio, o botão fica escondido ou mostra "Em breve".

- `LOJA`: link do app na Play Store
- `CONVITE`: link para entrar nos testes
- `INSTAGRAM`: endereço do perfil

Quando o app estiver na loja, revise também no `index.html` o que o `config.js` não alcança para quem não roda JavaScript (buscadores e prévias de link): as metas `description` e os textos "em breve".

## Publicar

O GitHub Pages publica o que está na branch `main`. Trabalhe em outra branch, teste, e só faça o merge na `main` com o ok do Marcos. A atualização leva alguns minutos, e o navegador pode guardar a versão antiga por cerca de 10 minutos.

- Não apague `CNAME` (domínio) nem `.nojekyll`.
- Mudou `assets/estilo.css` ou `assets/site.js`? Aumente o `?v=1` no `index.html` e no `404.html`.
- Mudou o script dentro do `<head>` do `index.html`? Atualize o hash `sha256-` da `Content-Security-Policy`.
- A política de segurança só aceita arquivos do próprio site. Para incluir algo de fora (fonte, vídeo, estatística) é preciso mudar a política de segurança e, se houver coleta de dados, a política de privacidade antes.

## Testar no computador

    python3 -m http.server 8000

Depois abra http://localhost:8000.
