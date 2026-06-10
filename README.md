# DK Auto Peças — Landing Page (demo)

Landing page de demonstração para a **DK Auto Peças**, autopeças em Porto Alegre/Sarandi — RS.

**Demo online:** [tofariasti.github.io/dkautopecas](https://tofariasti.github.io/dkautopecas/)

**Site (tela cheia):** [tofariasti.github.io/dkautopecas/site/](https://tofariasti.github.io/dkautopecas/site/)

## Pré-visualização

| Mobile | Desktop | Demo com moldura |
|:------:|:-------:|:----------------:|
| ![Hero mobile](docs/marketing/01-hero-mobile.png) | ![Hero desktop](docs/marketing/02-hero-desktop.png) | ![Demo com moldura](docs/marketing/08-demo-moldura.png) |

| Produtos | Diferenciais | Canais | Localização |
|:--------:|:------------:|:------:|:-----------:|
| ![Produtos](docs/marketing/03-produtos.png) | ![Diferenciais](docs/marketing/04-diferenciais.png) | ![Canais](docs/marketing/05-canais.png) | ![Localização](docs/marketing/06-localizacao.png) |

| WhatsApp |
|:--------:|
| ![Contato WhatsApp](docs/marketing/07-contato-whatsapp.png) |

### Regenerar os prints

Após alterar o site, atualize as capturas a partir da versão publicada:

```bash
npm install
npm run capture:marketing
```

## Stack

- HTML estático
- CSS customizado
- JavaScript vanilla

## Início rápido

```bash
python3 -m http.server 8080
```

Abrir [http://localhost:8080](http://localhost:8080) (demo com moldura) ou [http://localhost:8080/site/](http://localhost:8080/site/) (site em tela cheia).

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run capture:marketing` | Gera prints em `docs/marketing/` |

## Estrutura

```
├── index.html              # Demo com moldura (preview)
├── site/
│   ├── index.html          # Landing page
│   ├── css/style.css
│   ├── js/main.js
│   └── assets/             # Logo e imagens
├── assets/
│   ├── css/preview.css     # Estilos da moldura
│   └── js/preview.js       # Troca desktop/tablet/mobile
└── docs/marketing/         # Prints para README e WhatsApp
```

## Dados da loja

| Campo | Valor |
|-------|--------|
| Endereço | Av. Sertório, 10160 — Sarandi, Porto Alegre/RS |
| CEP | 91310-721 |
| Horários | Seg–sex 8h30–18h30 · Sáb 8h30–12h30 |
| WhatsApp | (51) 98502-4358 — [wa.me/5551985024358](https://wa.me/5551985024358) |
| Shopee | [dk_autopecas_ltda](https://shopee.com.br/dk_autopecas_ltda) |
| Instagram | [@dk_autopecas](https://www.instagram.com/dk_autopecas/) |
