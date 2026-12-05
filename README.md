# Portfólio · Ingrid Brito

Site estático (HTML, CSS e JS puros, sem build). Tudo o que vai para o ar está nesta pasta.

```
index.html            página principal (abertura, Sobre, Portfólio, Contato)
css/style.css         visual da página principal
css/projeto.css       base comum das páginas de projeto
js/main.js            abertura, carrossel, formulário  ← a lista de trabalhos (WORKS) fica aqui
js/imagens.js         tamanhos das imagens WebP (gerado; não precisa mexer)
js/projeto.js         link "Voltar ao portfólio" e vídeos das páginas de projeto
projetos/<nome>/      uma página por projeto
img/  video/          imagens (JPG/PNG + versões .webp) e vídeos
```

## Ver no computador

Abra o Terminal nesta pasta e rode:

```bash
python3 -m http.server 8080
```

Depois acesse http://localhost:8080 no navegador. Para parar, `Ctrl + C`.
(Abrir o `index.html` com dois cliques também funciona, mas as páginas de projeto ficam melhores pelo servidor.)

Atalhos: `index.html#portfolio`, `#sobre` e `#contato` abrem direto a seção, pulando a abertura.

## Domínio

As tags de compartilhamento, o `sitemap.xml` e o `robots.txt` usam `https://www.ingridola.com.br`.
Se o endereço mudar, troque nesses três arquivos (`index.html`, `sitemap.xml`, `robots.txt`):

```bash
sed -i '' 's#www.ingridola.com.br#NOVO-ENDERECO#g' index.html sitemap.xml robots.txt
```

Na hospedagem (Netlify, Vercel ou GitHub Pages), aponte o domínio `www.ingridola.com.br` nas configurações de domínio do serviço.

## Publicar

**Netlify (mais fácil):** entre em https://app.netlify.com/drop e arraste esta pasta. Pronto.
O `netlify.toml` já está configurado.

**Vercel:** em https://vercel.com/new, importe a pasta (ou um repositório com ela). Framework: “Other”, sem comando de build. O `vercel.json` já está configurado.

**GitHub Pages:** crie um repositório, envie o conteúdo desta pasta e, em *Settings → Pages*, escolha a branch `main` e a pasta `/ (root)`. O arquivo `.nojekyll` já está aqui.

## Formulário de contato

“Enviar por e-mail” abre o e-mail de quem escreve já preenchido; “Enviar pelo WhatsApp” abre a conversa.
Para receber as mensagens direto (Formspree), siga o comentário **FORMULÁRIO** em `js/main.js`.

## Imagens novas

Ao trocar ou incluir uma imagem, o JPG/PNG sozinho já funciona. Para ganhar a versão WebP leve,
gere `nome.webp` (e, se a imagem for grande, `nome-640.webp`, `nome-1280.webp`, `nome-1920.webp`)
— por exemplo em https://squoosh.app — e acrescente a entrada em `js/imagens.js`.
