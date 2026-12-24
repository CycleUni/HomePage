// The milestones page (/changelog/, /en/changelog/). Each date is the date of a commit, or of a repository's creation, on
// CycleUni's GitHub, except the product launches, which are the days their domains were registered (the owner's choice), and
// entries whose comment says the owner gave the date; the evidence for each entry is in its comment. Add a new entry at the top when something ships.
import type { Lang } from './content';

const GITHUB = 'https://github.com/CycleUni';

export interface Milestone {
  /** YYYY-MM-DD, from GitHub. */
  date: string;
  title: Record<Lang, string>;
  text: Record<Lang, string>;
  /** href: one address, or one per language where the page it opens has both. */
  link?: { href: string | Record<Lang, string>; label: Record<Lang, string> };
}

/** Newest first. */
export const milestones: Milestone[] = [
  {
    // UniCou PR #72 (demo mode inside the main App, served at unicou.app/demo) merged 2026-12-23 and checked live that day.
    date: '2026-12-23',
    title: { 'zh-TW': 'UniCou 示範版', en: 'A UniCou demo to try' },
    text: {
      'zh-TW': '不用登入，打開 unicou.app/demo 就能用範例課程試用 UniCou。',
      en: 'Open unicou.app/demo and try UniCou with a sample course, without signing in.',
    },
    link: { href: { 'zh-TW': 'https://unicou.app/demo/?lang=zh', en: 'https://unicou.app/demo/?lang=en' }, label: { 'zh-TW': '試用示範版', en: 'Try the demo' } },
  },
  {
    // HomePage repository created 2026-12-20, PR #1 merged the same day; Workers Builds deploys main to cycleuni.com.
    date: '2026-12-20',
    title: { 'zh-TW': 'CycleUni 官網上線', en: 'The CycleUni website goes live' },
    text: {
      'zh-TW': 'cycleuni.com 上線，一次介紹 UniBooks、UniCou 與 CycleUni 帳號。',
      en: 'cycleuni.com goes live, presenting UniBooks, UniCou and the CycleUni account in one place.',
    },
    link: { href: `${GITHUB}/HomePage`, label: { 'zh-TW': 'GitHub', en: 'GitHub' } },
  },
  {
    // UniCou 2026-12-17: "Deploy config: sign in through UniAuth", "Web login with shared accounts: one CycleUni button".
    // UniAuth 2026-12-17: "Route cycleuni.com/account ... to the Worker".
    date: '2026-12-17',
    title: { 'zh-TW': 'UniCou 改用 CycleUni 帳號登入', en: 'UniCou signs in with the CycleUni account' },
    text: {
      'zh-TW': 'UniCou 的登入改用共用的 CycleUni 帳號，帳號中心在 cycleuni.com/account。',
      en: 'UniCou now signs in with the shared CycleUni account, whose account centre is at cycleuni.com/account.',
    },
  },
  {
    // Launch = the day the domain was registered, as the owner asked (2026-12-21). unicou.app registered 2026-12-11
    // (Google Registry RDAP, registration event 2026-12-11T05:49Z).
    date: '2026-12-11',
    title: { 'zh-TW': 'UniCou 上線', en: 'UniCou goes live' },
    text: {
      'zh-TW': 'UniCou 在 unicou.app 上線。',
      en: 'UniCou goes live at unicou.app.',
    },
    link: { href: 'https://unicou.app/', label: { 'zh-TW': 'unicou.app', en: 'unicou.app' } },
  },
  {
    // UniAuth first commit 2026-12-09 ("Add UniAuth design docs and Hono Worker skeleton"); About first commit 2026-12-10.
    date: '2026-12-09',
    title: { 'zh-TW': '開始打造 CycleUni 帳號', en: 'Work starts on the CycleUni account' },
    text: {
      'zh-TW': '一組帳號用在 CycleUni 的所有服務，支援通行密鑰、Google、Apple 與學校登入。',
      en: 'One account for every CycleUni service, with passkeys and Google, Apple and school sign-in.',
    },
    link: { href: `${GITHUB}/UniAuth`, label: { 'zh-TW': 'GitHub', en: 'GitHub' } },
  },
  {
    // UniCou-About first commit 2026-12-03 ("UniCou help centre on VitePress").
    date: '2026-12-03',
    title: { 'zh-TW': 'UniCou 說明中心', en: 'The UniCou help centre' },
    text: {
      'zh-TW': 'UniCou 的使用說明、常見問題與條款有了自己的網站。',
      en: 'UniCou’s guides, answers and terms get a site of their own.',
    },
    link: { href: { 'zh-TW': 'https://unicou.app/about/', en: 'https://unicou.app/about/en/' }, label: { 'zh-TW': '說明中心', en: 'Help centre' } },
  },
  {
    // UniCou first commit 2026-11-20 ("docs: add UniCou feature list, SDD and development plan").
    date: '2026-11-20',
    title: { 'zh-TW': '開始開發 UniCou', en: 'Work starts on UniCou' },
    text: {
      'zh-TW': '大專院校的課堂即時互動平台：點名、課堂提問、作答與成績都在同一門課裡。',
      en: 'A live classroom platform for universities: attendance, questions in class, answers and grades, all in one course.',
    },
    link: { href: `${GITHUB}/UniCou`, label: { 'zh-TW': 'GitHub', en: 'GitHub' } },
  },
  {
    // From the owner (2026-12-21): UniBooks had a stall at Chihlee's anniversary fair on 2026-11-08. Not from GitHub.
    date: '2026-11-08',
    title: { 'zh-TW': 'UniBooks 在致理校慶擺攤', en: 'UniBooks at the Chihlee anniversary fair' },
    text: {
      'zh-TW': 'UniBooks 在致理科技大學校慶設攤，向同學介紹二手教科書平台。',
      en: 'UniBooks has a stall at Chihlee University of Technology’s anniversary fair, introducing students to the textbook platform.',
    },
  },
  {
    // UniBooks-About 2026-10-31: "serve the help centre from a Worker with static assets under unibooks.app/about";
    // UniBooks 2026-10-31: "declare the unibooks.app Custom Domain in wrangler.jsonc".
    date: '2026-10-31',
    title: { 'zh-TW': 'UniBooks 說明中心搬到 unibooks.app', en: 'The UniBooks help centre moves to unibooks.app' },
    text: {
      'zh-TW': '說明中心改放在 unibooks.app/about，和 UniBooks 本身在同一個網址底下。',
      en: 'The help centre moves to unibooks.app/about, under the same address as UniBooks itself.',
    },
    link: { href: { 'zh-TW': 'https://unibooks.app/about/', en: 'https://unibooks.app/about/en/' }, label: { 'zh-TW': '說明中心', en: 'Help centre' } },
  },
  {
    // UniBooks-About 2026-10-22: "docs: name CycleUni as the team behind UniBooks and add a team page".
    date: '2026-10-22',
    title: { 'zh-TW': 'CycleUni 成為團隊的名字', en: 'CycleUni becomes the team’s name' },
    text: {
      'zh-TW': 'CycleUni 從產品名稱變成 UniBooks 背後團隊的名字，之後的產品都在這個名字底下。',
      en: 'CycleUni turns from a product name into the name of the team behind UniBooks, and every later product sits under it.',
    },
  },
  {
    // UniBooks first commits 2026-10-13 ("Angular app served as Workers Static Assets", "single Cloudflare Worker backend on Hono").
    date: '2026-10-13',
    title: { 'zh-TW': 'UniBooks 新版本', en: 'A new UniBooks' },
    text: {
      'zh-TW': 'UniBooks 重新打造，整個服務改在 Cloudflare 上執行。',
      en: 'UniBooks is rebuilt, and the whole service now runs on Cloudflare.',
    },
    link: { href: `${GITHUB}/UniBooks`, label: { 'zh-TW': 'GitHub', en: 'GitHub' } },
  },
  {
    // Launch = the day the domain was registered, as the owner asked (2026-12-21). unibooks.app registered 2026-09-16
    // (Google Registry RDAP, registration event 2026-09-16T04:51Z). UniBooks-About renamed the help site to UniBooks on 2026-09-30.
    date: '2026-09-16',
    title: { 'zh-TW': 'UniBooks 上線', en: 'UniBooks goes live' },
    text: {
      'zh-TW': '原本叫「CycleUni 易校網」的二手教科書平台改名 UniBooks，在 unibooks.app 上線。',
      en: 'The second-hand textbook platform, until then called CycleUni, is renamed UniBooks and goes live at unibooks.app.',
    },
    link: { href: 'https://unibooks.app/', label: { 'zh-TW': 'unibooks.app', en: 'unibooks.app' } },
  },
  {
    // UniBooks-About initial commit 2026-07-28: a help site titled 「CycleUni 易校網」, 二手教科書搜尋與媒合平台.
    date: '2026-07-28',
    title: { 'zh-TW': '「CycleUni 易校網」說明網站', en: 'The first CycleUni help site' },
    text: {
      'zh-TW': '二手教科書搜尋與媒合平台「CycleUni 易校網」寫下第一版的介紹、常見問題與條款。',
      en: 'The second-hand textbook platform, then called CycleUni, writes its first introduction, answers and terms.',
    },
  },
  {
    // CategoryList and SchoolList repositories created 2026-07-25, the first two repositories of the CycleUni organisation.
    date: '2026-07-25',
    title: { 'zh-TW': 'CycleUni 在 GitHub 起步', en: 'CycleUni starts on GitHub' },
    text: {
      'zh-TW': '建立第一批專案：台灣大專院校清單與教科書分類清單。',
      en: 'The first repositories: a list of Taiwan’s universities and a list of textbook categories.',
    },
  },
];

/** A milestone's link in one language. */
export const linkHref = (link: NonNullable<Milestone['link']>, lang: Lang) => (typeof link.href === 'string' ? link.href : link.href[lang]);

export const milestoneText: Record<Lang, { title: string; description: string; crumb: string; headline: string; lead: string; listLabel: string }> = {
  'zh-TW': {
    title: '更新紀錄｜CycleUni 易校網',
    description: 'CycleUni 從第一個專案到 UniBooks、UniCou 與 CycleUni 帳號的重要時間點。',
    crumb: '更新紀錄',
    headline: '更新紀錄',
    lead: 'CycleUni 從第一個專案到現在的重要時間點，日期取自 GitHub 與網域註冊紀錄。',
    listLabel: '里程碑，由新到舊',
  },
  en: {
    title: 'Milestones | CycleUni',
    description: 'The main moments of CycleUni, from its first repository to UniBooks, UniCou and the CycleUni account.',
    crumb: 'Milestones',
    headline: 'Milestones',
    lead: 'The main moments of CycleUni so far, from its first repository to today. Dates come from GitHub and the domains’ registration records.',
    listLabel: 'Milestones, newest first',
  },
};
