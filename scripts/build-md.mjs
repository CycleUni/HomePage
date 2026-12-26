// After `astro build`: dist/**/index.md beside every page and dist/llms.txt, dist/en/llms.txt, for AI agents (agent-md.mjs).
// A new page gets its Markdown by itself; add it to a group below, or llms.txt lists it under 其他 / More.
import { buildAgentMarkdown } from './agent-md.mjs';

const count = buildAgentMarkdown({
  dir: new URL('../dist/', import.meta.url).pathname,
  site: 'https://cycleuni.com/',
  languages: [
    {
      prefix: '',
      lang: 'zh-Hant-TW',
      title: 'CycleUni 易校網',
      summary: 'CycleUni 做給大專院校師生使用的服務：二手教科書平台 UniBooks、課堂即時互動平台 UniCou，以及共用的 CycleUni 帳號。',
      notes: [
        '這份目錄給 AI 工具讀。每一頁都有 Markdown 版，文字與網頁相同；網址去掉結尾的 `index.md` 就是網頁。English: [llms.txt](https://cycleuni.com/en/llms.txt)',
      ],
      home: '首頁',
      more: '其他',
      groups: [
        { title: '產品', pages: ['products/index', 'unibooks/index', 'unicou/index'] },
        { title: '關於', pages: ['faq/index', 'team/index', 'contact/index', 'changelog/index', 'brand/index'] },
      ],
      links: [
        {
          title: '說明中心',
          items: [
            { text: 'UniCou 說明中心', href: 'https://unicou.app/about/llms.txt', note: '學生與教師的操作說明、連接 AI 工具（MCP）、常見問題、服務條款與隱私權聲明' },
            { text: 'UniBooks 說明中心', href: 'https://unibooks.app/about/llms.txt', note: '找書、刊登與交易的操作說明、常見問題、服務條款與隱私權聲明' },
            { text: 'CycleUni 帳號', href: 'https://cycleuni.com/about/llms.txt', note: '帳號的服務條款與隱私權聲明' },
          ],
        },
        {
          title: '使用產品',
          items: [
            { text: 'UniBooks', href: 'https://unibooks.app/' },
            { text: 'UniCou', href: 'https://unicou.app/' },
            { text: 'UniCou 示範版', href: 'https://unicou.app/demo/?lang=zh', note: '不用登入' },
            { text: '帳號中心', href: 'https://cycleuni.com/account' },
          ],
        },
      ],
    },
    {
      prefix: 'en/',
      lang: 'en',
      title: 'CycleUni',
      summary: 'CycleUni makes services for university students and teachers: UniBooks, a second-hand textbook platform, UniCou, a live class interaction platform, and the CycleUni account behind them.',
      notes: [
        'This index is for AI tools. Every page has a Markdown version with the same words; leave off the `index.md` at the end of the address for the web page. 繁體中文: [llms.txt](https://cycleuni.com/llms.txt)',
      ],
      home: 'Home',
      more: 'More',
      groups: [
        { title: 'Products', pages: ['products/index', 'unibooks/index', 'unicou/index'] },
        { title: 'About', pages: ['faq/index', 'team/index', 'contact/index', 'changelog/index', 'brand/index'] },
      ],
      links: [
        {
          title: 'Help centres',
          items: [
            { text: 'UniCou help centre', href: 'https://unicou.app/about/en/llms.txt', note: 'guides for students and teachers, connecting AI apps (MCP), FAQ, terms and privacy policy' },
            { text: 'UniBooks help centre', href: 'https://unibooks.app/about/en/llms.txt', note: 'guides to finding, listing and trading books, FAQ, terms and privacy policy' },
            { text: 'CycleUni account', href: 'https://cycleuni.com/about/en/llms.txt', note: 'terms and privacy policy of the account' },
          ],
        },
        {
          title: 'Use the products',
          items: [
            { text: 'UniBooks', href: 'https://unibooks.app/' },
            { text: 'UniCou', href: 'https://unicou.app/' },
            { text: 'UniCou demo', href: 'https://unicou.app/demo/?lang=en', note: 'no sign-in needed' },
            { text: 'Account centre', href: 'https://cycleuni.com/account' },
          ],
        },
      ],
    },
  ],
});
console.log(`build-md: ${count} pages in Markdown, 2 llms.txt`);
