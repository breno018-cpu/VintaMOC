# VintaMOC — E-Commerce Streetwear Autoral & Command Center

Plataforma completa de e-commerce streetwear autoral construída em **Next.js 16 (App Router + Turbopack)**, **React 19**, **TypeScript** e **Tailwind CSS v4**.

## Principais Recursos

- **Vitrine Responsiva (320px a 4K)**: Catálogo interativo com filtros por categoria/tamanho, busca instantânea, combo "Monte o Look" (10% OFF), Lookbook com hotspots e página individual por produto com OpenGraph/SEO dinâmico.
- **Checkout Express Sem Login**: Compra rápida com busca automática de CEP (BrasilAPI/ViaCEP), cálculo de frete Correios (PAC/SEDEX/Local) e cupons dinâmicos.
- **API Própria Pix -> Cripto (On-Ramp & Tesouraria)**:
  - Cliente paga em **dinheiro real (R$) via PIX** em qualquer banco brasileiro (`POST /api/pix-crypto/gerar-pix` com BR Code EMV + CRC16).
  - Webhook PSP (`POST /api/pix-crypto/webhook-psp`) converte automaticamente `BRL -> USDT/BTC/ETH/SOL` e liquida on-chain na carteira da empresa.
  - Suporte também a pagamento Web3 direto (`/api/crypto/*`).
- **Painel Administrativo Command Center (`/admin`)**:
  - **Dashboard Executivo**: KPIs, gráficos por categoria/pagamento e alertas de estoque crítico.
  - **Anúncios & Catálogo**: Editor completo em 4 abas com upload real de imagens (`/api/admin/upload`), tamanhos, color picker, selos, duplicação e pausa em 1 clique.
  - **Ordem & Esteiras**: Reordenação de produtos (`#1`, `↑`, `↓`) e controle de ordem/visibilidade das esteiras da página inicial.
  - **Pedidos & Despacho**, **Clientes & CRM (CSV)**, **Cupons & Descontos**, **Gateway Pix -> Cripto**, **Bling ERP v3**, **Importador ML** e **Configurações & Backup (JSON/CSV)**.

---

## Deploy em Produção (Vercel)

1. Importe o repositório `https://github.com/breno018-cpu/VintaMOC` na [Vercel](https://vercel.com/new).
2. Configure as variáveis de ambiente copiando o modelo [`.env.example`](./.env.example):
   - **Pix -> Cripto**: `PIX_MERCHANT_KEY`, `PIX_PSP_WEBHOOK_SECRET`, `PIX_CRYPTO_TARGET_CURRENCY`, `CRYPTO_WALLET_USDT` / `BTC` / `ETH` / `SOL`.
   - **Bling ERP v3**: `BLING_API_KEY`, `BLING_DEPOSIT_ID`.
   - **Correios**: `CORREIOS_USER`, `CORREIOS_TOKEN`, `CORREIOS_CARTAO_POSTAGEM`, `CORREIOS_CONTRATO`, `CORREIOS_CEP_ORIGEM`.
   - **Loja**: `NEXT_PUBLIC_STORE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`.
3. Clique em **Deploy**. O endpoint `/api/health` valida o status das integrações em produção.

---

## Rodando Localmente

```bash
npm install
npm run dev       # Desenvolvimento
npm run build     # Build de produção
npm run start     # Servidor de produção
```

- **Painel Administrativo**: `/admin`
- **Health Check**: `/api/health`
- **SEO**: `/sitemap.xml` e `/robots.txt`
