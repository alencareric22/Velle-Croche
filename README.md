# Vellé by JÓCROCHÉ

Site institucional e catálogo do ateliê **Vellé by JÓCROCHÉ**, especializado em bolsas e peças em crochê feitas à mão, com fios selecionados e acabamento artesanal.

Instagram: [@by_jocroche](https://instagram.com/by_jocroche)

## O que o site faz

- **Início** (`index.html`) — apresentação do ateliê, coleções e peças em destaque.
- **Produtos** (`produtos.html`) — catálogo com busca, filtros por categoria e status, e sacola de compras.
- **Encomende** (`encomende.html`) — formulário de encomenda sob medida, enviado pelo WhatsApp.
- **Sobre Nós** (`sobre.html`) — história e proposta do ateliê.

## Funcionalidades

- Sacola de compras com quantidades, salva no navegador (`localStorage`).
- Finalização do pedido pelo WhatsApp, com a mensagem já montada a partir da sacola.
- Filtros por categoria/status e busca por nome no catálogo.
- Layout responsivo, com menu mobile.

## Tecnologias

- HTML5, CSS3 e JavaScript puro (sem frameworks).
- Fontes: Cormorant Garamond e Plus Jakarta Sans (Google Fonts).
- Imagens otimizadas em WebP.

## Como rodar

Abra o `index.html` no navegador ou sirva a pasta com qualquer servidor estático:

```bash
python3 -m http.server 8000
```

## Configuração

- O número de WhatsApp que recebe os pedidos fica em `script.js`, na constante `WHATSAPP_NUMBER` (formato: código do país + DDD + número, só dígitos).
- Os produtos (nome, preço, material, medidas e foto) ficam no array `PRODUCTS`, também em `script.js`.

---

Desenvolvido por [Eric Alencar](https://github.com/alencareric22) — estudante de Ciência da Computação.
