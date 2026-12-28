# CycleUni HomePage

CycleUni 官方網站 `cycleuni.com`（Astro 靜態輸出，繁中與英文）。部署成只有 Static Assets 的 Cloudflare Worker，架構同 UniCou-About／UniBooks-About／About。

```bash
npm ci
npm run dev        # 本機預覽（astro dev）
npm run check      # astro check＋建置＋檢查 dist（無內嵌腳本／樣式、沒有占用其他 Worker 的路徑）
npm run lighthouse # 用 Chrome 量速度（首頁與產品頁）與無障礙（每一頁，淺色與深色）；GitHub 上每個 PR 自動跑
npm run preview    # 建置後用 wrangler dev 看真正的 Static Assets 行為（_headers、404、斜線導向）
npm run deploy     # 建置並 wrangler deploy
```

## 網域分工

`cycleuni.com` 由三個 Worker 共用。本站是 `cycleuni.com` 的自訂網域（Custom Domain），也就是整個網域的源站；其他 Worker 用路由（Route）掛在它前面，請求會先由路由比對，所以下列路徑永遠由其他 Worker 處理：

| 路徑 | Worker | repo |
| --- | --- | --- |
| `/account`、`/account/*`、`/.well-known/webauthn`、`/.well-known/assetlinks.json`、`/.well-known/change-password` | `uniauth` | CycleUni/UniAuth |
| `/about`、`/about/*`（帳號的服務條款與隱私權聲明） | `cycleuni-about` | CycleUni/About |
| 其餘全部（自訂網域） | `homepage`（本 repo） | CycleUni/HomePage |

本站不得另外宣告會和上表重疊的路由，也不得提供那些路徑的檔案（`scripts/verify-dist.mjs` 會檢查 `dist/`）。其他 `/.well-known/*` 檔案由需要它的一方加明確路由（UniAuth `docs/04-deployment.md` §10）。

## PR 預覽

每個 PR 建置完成後，Cloudflare 會在 PR 留言貼出預覽網址 `https://<分支名>.preview.cycleuni.com`（分支名裡的 `/` 會變成 `-`）。`preview.cycleuni.com` 在 `wrangler.jsonc` 設成只給預覽用，正式站不會出現在這個網域；DNS 與憑證由 Cloudflare 建立。

- 預覽網址是公開的，`public/_headers` 讓這些網址帶 `noindex`，不會進搜尋結果。
- 預覽只有本站，`/account` 與 `/about` 由其他 Worker 負責，在預覽網址上會是 404。
- 改 `routes` 要合併到 `main` 並部署後才生效。

## 結構

- `docs/tone.md`：全站文字的語氣與用詞準則，改字或加新頁前先看。
- `src/i18n/content.ts`：兩種語言的全部文字。產品敘述以各產品的說明中心與 repo 為準，那邊改了這裡再跟著改。
- `src/components/Home.astro`：首頁本體（主視覺（一個按鈕捲到產品區，不為個別產品放按鈕，產品變多時不用重做；旁邊是產品的真實畫面）、產品（每列有怎麼開始；UniCou 那列有示範版與教師申請；最後一行是 CycleUni 帳號，只提已經用它登入的產品，說明在 `/products/`）、資料與安全（三點，其餘在隱私權聲明）、團隊、結尾；產品與團隊是摘要，詳細內容在各自的頁面；學校與系所合作在聯絡頁 `/contact/#schools`）。每段的版型刻意不同：產品是大圖左右交錯、重點橫排四欄，「資料與安全」是三欄，團隊是左標題右內容；`src/pages/index.astro` 與 `src/pages/en/index.astro` 只是帶入語言。
- 產品總覽 `/products/`、團隊 `/team/`、聯絡 `/contact/`（與 `/en/` 版）：文字在 `src/i18n/pages.ts`，頁面在 `src/components/ProductsPage.astro`、`TeamPage.astro`、`ContactPage.astro`。首頁的產品、團隊、聯絡三段只留摘要並連到這三頁，頁首的「產品」「團隊」「聯絡」直接連到這三頁，「帳號」直接連到帳號中心 `/account`，目前所在的頁面以 `aria-current` 標示。產品總覽每個產品只放一句摘要與比較表，功能寫在各自的產品頁，不在這裡重複。團隊頁的時間軸取 `src/i18n/milestones.ts` 最新五項。這三頁不載入 Google Analytics（隱私權聲明第十之一節沒有列出）。
- 常見問題 `/faq/`（與 `/en/faq/`）：文字在 `src/i18n/pages.ts` 的 `faqPage`，頁面在 `src/components/FaqPage.astro`。只放開始使用前會想知道的事，依身分分組；操作步驟留在各產品的說明中心。每題答案的出處寫在該題上方的註解，說明中心或隱私權聲明改了，這裡跟著改。同一份問答也輸出成 FAQPage 結構化資料。不載入 Google Analytics。
- 麵包屑：首頁以外的每一頁最上方都有（`src/components/Breadcrumb.astro`），路徑由 `src/lib/crumbs.ts` 的 `crumbs()` 產生，同一份也輸出成 BreadcrumbList 結構化資料；頁面在麵包屑裡的名稱是各文字檔的 `crumb`。
- `src/i18n/products.ts`、`src/components/ProductPage.astro`：產品介紹頁 `/unibooks/`、`/unicou/`（與 `/en/` 版）。只做介紹，使用說明與常見問題連到各產品的說明中心。
- `src/assets/shots/`：真實產品畫面（WebP），由 `src/lib/shots.ts` 取網址。建置時檔名加上內容雜湊（`/_astro/<名稱>.<雜湊>.webp`），瀏覽器快取 5 分鐘；換圖時直接蓋掉同名檔案，網址會跟著變，不會有人看到舊圖。UniBooks 取自 unibooks.app 首頁，UniCou 取自說明中心使用說明的圖片（範例課程，沒有示範模式橫幅）。`src/components/Frame.astro` 加上瀏覽器或手機外框。沒有頁面用到的截圖會讓建置失敗，要刪掉。
- 自動檢查：`scripts/verify-dist.mjs` 在每次建置（含 Cloudflare）檢查 dist，並限制每頁的程式碼與圖片大小，超過就建置失敗、不會上線；`scripts/lighthouse.mjs` 由 `.github/workflows/check.yml` 在 GitHub 上對每個 PR 與 main 執行，速度低於門檻或無障礙未滿 100 分就顯示失敗。兩者的上限都寫在各自檔案開頭附近，頁面有正當理由變重時，在同一個 PR 調整。
- `public/og/`：分享預覽圖，首頁（`cycleuni-*`）與兩個產品頁（`unibooks-*`、`unicou-*`）各有中、英兩張，由 `scripts/og/og.html` 截圖產生，做法寫在該檔開頭。
- `public/favicon.ico`、`apple-touch-icon.png`、`icon-192.png`、`icon-512.png`、`site.webmanifest`：網站圖示，由 `scripts/icons/icon.html` 截圖產生（米白底＋墨藍標誌；favicon.ico 為透明底 16／32／48）。
- `src/seo/pages.ts`：所有可索引頁面（中英對照），`src/pages/sitemap.xml.ts` 依此產生 `/sitemap.xml`（含 hreflang 對照），`public/robots.txt` 指向它。新增頁面時要加進這裡，`scripts/verify-dist.mjs` 會檢查 sitemap 與實際頁面一致。
- 給 AI 工具讀的 Markdown：建置時 `scripts/build-md.mjs` 在每一頁旁邊產生 `index.md`（例如 `/unicou/index.md`），並產生目錄 `/llms.txt`、`/en/llms.txt`（格式依 llmstxt.org）。內容直接從建置好的 HTML 轉換，不用另外維護；新增頁面時會自動產生，只要在 `build-md.mjs` 把它放進目錄的一組。每一頁的 `<head>` 有連到自己的 Markdown 版與目錄。轉換程式 `scripts/agent-md.mjs` 和 UniCou-About、UniBooks-About、About 的 `docs/.vitepress/agent-md.mjs` 是同一份，改了要一起改。`_headers` 讓這些檔案以 UTF-8 送出，並標成 `noindex`，搜尋結果只會出現網頁。
- `src/seo/structured-data.ts`：JSON-LD 結構化資料（Organization、WebSite，產品頁另有 WebApplication／SoftwareApplication，首頁以外都有麵包屑）。只放頁面上已經寫的事實，不放評分、使用者數或價格；產品平台在 `src/i18n/products.ts` 的 `schema` 欄位，和頁面上的平台清單一起改。
- `public/theme.js`：深色／淺色切換，在 `<head>` 阻塞載入，第一次繪製前套用；`src/scripts/reveal.ts`：區塊捲動淡入，系統開啟「減少動態效果」時不作用。
- 動態（系統開啟「減少動態效果」時全部不動）：換頁淡入用瀏覽器內建的跨頁轉場（`site.css` 的 `@view-transition`，頁首不動，不支援的瀏覽器照舊換頁）；`src/scripts/prefetch.ts` 在滑鼠停在站內頁面連結上、聚焦或觸控時先載入那一頁（不碰 `/account`、`/about` 等其他 Worker 的路徑，省流量模式與 2G 不載）；按鈕按下的回饋與連結箭頭的移動在 `site.css`。
- `src/components/Demo.astro` ＋ `src/scripts/demo.ts`：UniCou 頁「課堂即時作答」的操作短動畫，用說明中心同一題的真實畫面（老師主控台 t31、t33，學生手機 s10–s13）依序切換，畫在 `products.ts` 的 `demo`。進入畫面一半以上才播、播兩輪停在最後一格，有暫停鍵，步驟可點；沒有 JavaScript 時顯示最後一格。
- `src/scripts/copy.ts`：聯絡頁信箱旁的「複製」按鈕，沒有 JavaScript 或瀏覽器不能寫入剪貼簿時不顯示。
- `public/analytics.js`：GA4（`G-PYHFPMWCZV`）設定；`gtag.js` 從本網域的 `/metrics/` 非同步載入，數據也送往這裡，由 Cloudflare 的 Google tag gateway 轉送（設定在 CycleUni/cloudflare-infra 的 `cycleuni_dns.tf`），避免被內容封鎖工具擋掉。本機與預覽網址沒有 `/metrics/`，不會統計。CSP 仍為 GA4 開放 `www.googletagmanager.com` 與 `*.google-analytics.com`，因為 `gtag.js` 會自行連到其中幾個。
- `src/layouts/Layout.astro`：頁首、頁尾、meta 與 hreflang。窄螢幕（≤720px）的頁首區塊連結收進頁首左邊的選單圖示按鈕（無文字、無外框，aria-label「選單」），由 `src/scripts/menu.ts` 控制（aria-expanded、Esc 關閉並回到按鈕）；沒有 JavaScript 時按鈕不顯示，同樣的連結在頁尾。頁尾的產品連結與客服信箱取自 `src/i18n/content.ts`。
- `src/styles/tokens.css`：色彩、字型、間距、圓角，取自 UniAuth `web/src/styles/tokens.css`（CycleUni 品牌套件：墨藍 `#1C2140`、米白 `#F5F1E8`、番茄紅 `#E5533C`、Plus Jakarta Sans），讓官網與同網域的帳號頁看起來是同一個品牌。改色票時兩邊一起改。
- `public/brand/`：CycleUni-logo 的 SVG，`viewBox` 已裁到墨跡（與 UniAuth `scripts/sync-brand.mjs` 相同數值），CSS 高度就是看得見的高度。
- `public/products/`：UniBooks 與 UniCou 的圖示，取自各自的網站。
- 品牌素材頁 `/brand/`（與 `/en/brand/`）：`src/i18n/brand.ts`、`src/components/BrandPage.astro`。可下載的檔案在 `public/brand/kit/`，是 CycleUni/CycleUni-logo、UniBooks `client/public/icons/`、UniCou-About `docs/public/` 原檔的複本（原檔改了要再複製一次）；`/brand/cycleuni-brand-kit.zip` 在建置時由 `src/pages/brand/cycleuni-brand-kit.zip.ts` 從同一批檔案打包。
- 更新紀錄頁 `/changelog/`（與 `/en/changelog/`）：`src/i18n/milestones.ts`，每一項的日期取自 GitHub 的 commit 或 repo 建立日期，依據寫在該項的註解。連結的頁面有中英兩版時，`link.href` 依語言各寫一個。
- Google Analytics 只在隱私權聲明第十之一節列出的頁面（首頁與產品頁）載入；其他頁面（含 404）在 `Layout` 傳 `analytics={false}`，`scripts/verify-dist.mjs` 會檢查。要在新頁面統計，先改隱私權聲明（CycleUni/About）。
- Cloudflare Web Analytics 由 Cloudflare 在送出每一頁時自動加上（不在 dist 裡），涵蓋全站，寫在隱私權聲明第十之二節。CSP 的 `script-src` 為它開放 `static.cloudflareinsights.com`；資料送回同網域的 `/cdn-cgi/rum`。開關在 Cloudflare 的 Web Analytics。
- `public/_headers`：CSP（只允許 `'self'`，沒有 `'unsafe-inline'`）、HSTS（只限 `cycleuni.com`，不含子網域）、Permissions-Policy 與快取。

## 設計原則（同 UniAuth）

平而不疊：沒有漸層、沒有陰影；區塊靠 2px 墨線與 1px 細線區分，不用卡片堆。番茄紅只當圖形（標誌、標題前的小點），不當文字。狀態用圓點＋文字（實心＝已上線、空心＝準備上線）。跟隨系統的淺色／深色主題，沒有 JavaScript。

## 第一次部署

自訂網域會由 Cloudflare 自動在 `cycleuni.com` 建立 DNS 紀錄。如果 `cycleuni.com` 本身已經有 A、AAAA 或 CNAME 紀錄（例如現在讓 `/account` 路由能運作的那筆代理紀錄），部署會因衝突失敗，要先在 DNS 刪掉那筆，再 `npm run deploy`。刪掉到部署完成之間，`/account` 與 `/about` 會暫時連不上，所以兩步要接著做。MX、TXT 等郵件紀錄不受影響。
