# Portfólio · Mateus Oliveira Monteiro

Site estático (HTML, CSS e JavaScript puros), sem etapa de build. Inglês é o idioma padrão, com troca para português, tema escuro/claro, idade calculada automaticamente e currículo em PDF gerado no próprio navegador.

## Estrutura

```
index.html          página
css/style.css       visual (cores dos dois temas no topo do arquivo)
js/content.js       TODO O CONTEÚDO do site e do PDF (edite aqui)
js/app.js           renderização, idioma, tema, galeria, contador de idade
js/cv.js            gerador do currículo PDF (jsPDF)
js/vendor/          jsPDF (local, não depende de CDN)
fonts/              Space Grotesk e JetBrains Mono (locais)
assets/img/         fotos em .webp
assets/video/       vídeo de apresentação do IF
```

## Como atualizar

1. Abra `js/content.js` e edite o texto (cada item tem `en` e `pt`).
2. Para uma nova foto, coloque o arquivo em `assets/img/` (de preferência `.webp`, até 1400 px) e aponte o caminho no item correspondente.
3. Atualize `LAST_UPDATED` no topo de `js/app.js`.
4. O currículo PDF se atualiza sozinho, porque lê o mesmo `content.js`.

Para ver localmente: `python3 -m http.server` na pasta e abrir `http://localhost:8000`.

## Publicar de graça na Vercel com domínio próprio

1. Crie um repositório no GitHub (ex.: `portfolio`) e envie esta pasta.
2. Em vercel.com, entre com o GitHub, clique em **Add New → Project**, escolha o repositório e clique em **Deploy** (framework: *Other*, sem comando de build).
3. Compre o domínio (ex.: `mateusmonteiro.dev` na Cloudflare, Porkbun ou Namecheap).
4. Na Vercel: **Project → Settings → Domains → Add** e digite o domínio. A Vercel mostra os registros DNS (um `A` para o domínio raiz e um `CNAME` para `www`); cadastre-os no painel de onde comprou.
5. Em poucos minutos o site fica no ar com HTTPS. Cada `git push` publica uma nova versão.

Se o domínio final for outro, troque `site` em `profile.links` no `content.js` (é o link que aparece no rodapé do PDF).
