# LK Tech — site institucional

Site estático responsivo, sem framework e sem dependências de instalação. HTML, CSS e JavaScript. Os serviços não exibem preços: a conversão é por pedido de orçamento.

## Configure o contato

Abra `config.js` e preencha:
- `whatsapp`: número real com código 55 + DDD + número, sem espaços, traços ou sinais.
- `instagram`: nome de usuário sem @.

Enquanto o WhatsApp estiver vazio, o formulário prepara uma mensagem para copiar, sem enviar nada a terceiros. Após configurar um número real, abre uma conversa no WhatsApp com a mensagem preenchida. O cliente precisa confirmar o envio no próprio WhatsApp. Não há backend, banco de dados ou serviço de e-mail.

## Testar localmente

Abra `index.html` no navegador ou rode no terminal, dentro da pasta:

```bash
python3 -m http.server 8000
```

Acesse http://localhost:8000.

## Publicar no GitHub

1. Crie um repositório vazio chamado `lk-tech` na sua conta do GitHub.
2. Extraia o ZIP e acesse a pasta `lk-tech`.
3. No terminal (com Git instalado), execute:

```bash
git init
git add .
git commit -m "Site institucional LK Tech"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/lk-tech.git
git push -u origin main
```

Substitua SEU-USUARIO pelo seu usuário do GitHub. Você também pode usar a opção Add file > Upload files no GitHub, mantendo os arquivos na raiz do repositório.

## Publicar na Vercel

1. Acesse https://vercel.com e conecte sua conta GitHub.
2. Crie um novo projeto e importe o repositório.
3. Framework Preset: Other. Root Directory: raiz do projeto. Build Command: vazio. Se precisar indicar Output Directory, use `.` (raiz).
4. Clique em Deploy. A Vercel atribuirá um endereço público. Alterações enviadas à branch principal podem acionar novas publicações automaticamente.

Antes de divulgar, teste todos os botões e configure os contatos reais. Em Project Settings > Domains é possível vincular um domínio próprio.

## Arquivos

- index.html: conteúdo, SEO local e estrutura.
- styles.css: identidade visual, responsividade e layout.
- config.js: dados comerciais.
- script.js: menu, formulário, WhatsApp e janelas de diálogo.
- assets/: logo, favicon e imagem ilustrativa de bancada.

A imagem da bancada é ilustrativa, gerada para o site, não uma foto da oficina ou de um trabalho realizado. Substitua por fotos reais assim que possível. Não há depoimentos inventados, preços públicos ou promoções falsas. Revise a região de atendimento, serviços, política de privacidade e detalhes da empresa antes de publicar.
