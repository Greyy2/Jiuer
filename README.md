# Jieur Studio — Handmade Crochet Commerce OS

Next.js 15 storefront + Business Workspace for handmade crochet flowers, plushies, dolls, and custom gifts.

## Features
- **Storefront:** Home (`/`), Shop catalog with 2-row filters (`/shop`), Product Detail (`/products/[slug]`), Cart & Order Request (`/cart`), Floating contact widget.
- **Business Workspace (`/workspace`):**
  - Channel fee & profit calculator (`Web/Direct`, `Facebook Page`, `TikTok Shop`, `Shopee`, `Etsy`).
  - Monthly material expense tracker (yarn, flower cores, packaging, linked order codes).
  - Social messaging links & order notification bot (`/api/notify-order`).
  - Overview, Products & Cost Floor, Orders, Production Kanban.

## Local Development
```bash
npm install
npm run dev
```

## Deploy to Vercel
1. Push this directory to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/new) (Framework Preset: **Next.js**).
3. Click **Deploy**. Every subsequent `git push` automatically builds and updates the live site.

## Environment Variables
Currently **no environment variables are required** to build or run the app.
- Order alert bot credentials (`telegramBotToken`, `telegramChatId`, `webhookUrl`) are passed dynamically from the Workspace UI to `/api/notify-order` and stored locally in browser `localStorage`.
- When moving to production, you can optionally configure them in Vercel Environment Variables if you update `/api/notify-order` to read from `process.env`.
