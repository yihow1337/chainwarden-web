# Crypto AML Agent 介紹網站

個人小專案。`https://476124.xyz` 的靜態網站，介紹 [Crypto AML Agent](https://crypto-aml-agent.vercel.app)。
純 HTML/CSS/JS，不需要建置，部署在 Cloudflare Workers（Worker 名稱 `chainwarden-web`）。

```
public/             網站內容（直接修改這裡）
  index.html        單頁介紹（產品服務、運作流程、偵測能力、技術架構、關於我們）
  404.html          找不到頁面
  assets/           styles.css、main.js
  favicon.svg、robots.txt、sitemap.xml
src/index.js        在靜態檔案前執行：http → https、www → 主網域（301），並加上安全標頭（CSP、HSTS 等）
wrangler.jsonc      Worker 設定與自訂網域
```

## 本機預覽

```bash
npm install
npm run dev        # http://localhost:8787
```

## 部署 / 更新

```bash
npx wrangler login     # 只有第一次需要
npm run deploy
```

`wrangler.jsonc` 的 `routes` 已把 `476124.xyz` 與 `www.476124.xyz` 綁定為 Worker 的自訂網域，DNS 紀錄與 SSL 憑證由 Cloudflare 自動管理，
可在 Cloudflare 後台「Workers 和 Pages → chainwarden-web → 設定 → 網域和路由」查看。
