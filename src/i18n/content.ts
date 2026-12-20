// All words on the website, one object per language. The pages render from these only, so the two languages always have the
// same sections. Product facts come from each product's own about pages and repository (CycleUni/UniBooks-About,
// CycleUni/UniCou-About, CycleUni/UniCou, CycleUni/UniAuth); change them there first, then here. Product icons are the products'
// own files: UniBooks client/public/icons/logo-mark*.svg, UniCou-About docs/public/app-icon*.svg.

export type Lang = 'zh-TW' | 'en';

interface Point {
  title: string;
  text: string;
}
interface Product {
  id: string;
  name: string;
  /** This product's page on this site. */
  page: string;
  icon: string;
  /** The product's own dark-theme variant, shown when the system is dark. */
  iconDark: string;
  live: boolean;
  status: string;
  summary: string;
  body: string;
  more: string;
  points: Point[];
  links: { label: string; href: string }[];
}
export interface Content {
  lang: Lang;
  htmlLang: string;
  path: string;
  title: string;
  description: string;
  skip: string;
  ogAlt: string;
  nav: { products: string; account: string; team: string; contact: string; menu: string; theme: string; other: string; otherLabel: string; otherPath: string; otherLang: string };
  hero: { eyebrow: string; title: string; lead: string; primary: string; secondary: string };
  products: { title: string; intro: string; items: Product[] };
  account: { title: string; intro: string; methodsLabel: string; methods: string[]; button: string; note: string };
  principles: { title: string; items: Point[] };
  team: { title: string; intro: string; name: string; role: string; bio: string; github: string };
  contact: { title: string; intro: string; rows: { label: string; text: string; href: string }[] };
  footer: {
    label: string;
    /** The line under the footer's wordmark (the second half of the home page title). */
    tagline: string;
    copyright: string;
    /** The link to a product's page on this site. */
    overview: string;
    company: string;
    contact: string;
    terms: string;
    termsHref: string;
    privacy: string;
    privacyHref: string;
  };
  notFound: { title: string; text: string; home: string };
}

const GITHUB = 'https://github.com/CycleUni';

export const zhTW: Content = {
  lang: 'zh-TW',
  htmlLang: 'zh-Hant-TW',
  path: '/',
  title: 'CycleUni 易校網｜給大學校園的軟體',
  description: 'CycleUni 是一群資訊背景的大學生組成的團隊，開發二手教科書平台 UniBooks、課堂即時互動平台 UniCou，以及共用的 CycleUni 帳號。',
  skip: '跳到主要內容',
  ogAlt: 'CycleUni 易校網：UniBooks 與 UniCou',
  nav: { products: '產品', account: '帳號', team: '團隊', contact: '聯絡', menu: '選單', theme: '深色模式', other: 'English', otherLabel: 'Read this page in English', otherPath: '/en/', otherLang: 'en' },
  hero: {
    eyebrow: 'CycleUni 易校網',
    title: '讓校園裡的書與課，流通得更順。',
    lead: 'CycleUni 是一群資訊背景的大學生組成的團隊，開發給大專院校師生使用的服務：UniBooks 讓二手教科書找到下一位主人，UniCou 讓點名、提問與作答回到同一堂課裡。',
    primary: '看看我們的產品',
    secondary: 'GitHub',
  },
  products: {
    title: '產品',
    intro: '每個產品都有自己的網站與說明中心，使用方式、常見問題與條款都在那裡。',
    items: [
      {
        id: 'unibooks',
        name: 'UniBooks',
        page: '/unibooks/',
        more: '了解 UniBooks',
        icon: '/products/unibooks.svg',
        iconDark: '/products/unibooks-dark.svg',
        live: true,
        status: '已上線',
        summary: '台灣大專院校的二手教科書搜尋與媒合平台',
        body: '以 ISBN、書名或課程名稱找到需要的教科書，同一本書的所有賣家集中在同一頁比較書況與價格，再透過站內訊息與同校同學約好校園面交。',
        points: [
          { title: 'ISBN 搜尋', text: '同一本書的賣家聚合在同一頁' },
          { title: '到貨通知', text: '還沒有人刊登時，有人上架就通知你' },
          { title: '面交不收費', text: '不向買賣雙方抽成，也不收上架費' },
          { title: '學生驗證', text: '以 .edu.tw 學校信箱確認在學身分' },
        ],
        links: [
          { label: '前往 UniBooks', href: 'https://unibooks.app/' },
          { label: '說明中心', href: 'https://unibooks.app/about/' },
          { label: 'GitHub', href: `${GITHUB}/UniBooks` },
        ],
      },
      {
        id: 'unicou',
        name: 'UniCou',
        page: '/unicou/',
        more: '了解 UniCou',
        icon: '/products/unicou.svg',
        iconDark: '/products/unicou-dark.svg',
        live: true,
        status: '已上線',
        summary: '大專院校的課堂即時互動平台',
        body: '教師開課、匯入名單後，每一堂課的點名、提問與作答紀錄都累積在同一門課裡，課後一次匯出；學生用手機簽到、作答，查看正解與自己的紀錄。提供 iOS、Android 與網頁版。',
        points: [
          { title: '點名簽到', text: '準時與遲到依伺服器時間判定，需要時加上 GPS' },
          { title: '課堂即時作答', text: '教師播放題目，學生手機立刻收到，票數即時更新' },
          { title: '考試與作業', text: '計分考卷、自動批改，也能逐題人工批改' },
          { title: '成績匯出', text: '出缺席、作答與成績總表匯出成 CSV 或 Excel' },
        ],
        links: [
          { label: '前往 UniCou', href: 'https://unicou.app/' },
          { label: '說明中心', href: 'https://unicou.app/about/' },
          { label: 'GitHub', href: `${GITHUB}/UniCou` },
        ],
      },
    ],
  },
  account: {
    title: 'CycleUni 帳號',
    intro: 'CycleUni 各項服務共用的登入與身分平台。一組帳號，就能在我們的服務之間使用同一套登入方式；帳號與登入方式都在帳號中心管理。',
    methodsLabel: '登入方式',
    methods: ['Email 與密碼', 'Google', 'Apple', '通行密鑰'],
    button: '前往帳號中心',
    note: 'UniCou 已經用 CycleUni 帳號登入；UniBooks 改用 CycleUni 帳號的整合還在進行中。',
  },
  principles: {
    title: '我們怎麼做',
    items: [
      { title: '從教室出發', text: '我們自己就是學生。產品從校園裡真實的麻煩開始：一學期就用完的教科書，一堂課要切換好幾個工具。' },
      { title: '只拿需要的資料', text: '以 Google 登入時，我們只取得建立帳號需要的基本資料，例如 Email 與姓名，不會存取其他 Google 資料。' },
      { title: '原始碼公開', text: 'UniBooks 與 UniCou 的原始碼放在 GitHub 上，任何人都可以檢視。' },
    ],
  },
  team: {
    title: '團隊',
    intro: 'CycleUni 由一群資訊背景的大學生開發與營運。',
    name: '周恭煥',
    role: '產品開發',
    bio: '致理科技大學資訊管理系學生，開發了 UniBooks 與 UniCou。',
    github: 'https://github.com/kenchou2006',
  },
  contact: {
    title: '聯絡我們',
    intro: '有想法、有批評、有鼓勵，都歡迎告訴我們。帳號或產品使用上的問題，寄到該產品的信箱最快。',
    rows: [
      { label: 'CycleUni', text: 'support@cycleuni.com', href: 'mailto:support@cycleuni.com' },
      { label: 'UniBooks', text: 'support@unibooks.app', href: 'mailto:support@unibooks.app' },
      { label: 'UniCou', text: 'support@unicou.app', href: 'mailto:support@unicou.app' },
      { label: 'GitHub', text: 'github.com/CycleUni', href: GITHUB },
    ],
  },
  footer: { label: '頁尾', tagline: '給大學校園的軟體', copyright: '© 2026 CycleUni', overview: '產品介紹', company: 'CycleUni', contact: '聯絡我們', terms: '服務條款', termsHref: '/about/terms', privacy: '隱私權聲明', privacyHref: '/about/privacy' },
  notFound: { title: '找不到這個頁面', text: '這個網址沒有內容，可能已經移除或打錯了。', home: '回到首頁' },
};

export const en: Content = {
  lang: 'en',
  htmlLang: 'en',
  path: '/en/',
  title: 'CycleUni | Software for university campuses',
  description: 'CycleUni is a team of computing students building UniBooks, a second-hand textbook platform, UniCou, a live class interaction platform, and the CycleUni account behind them.',
  skip: 'Skip to main content',
  ogAlt: 'CycleUni: UniBooks and UniCou',
  nav: { products: 'Products', account: 'Account', team: 'Team', contact: 'Contact', menu: 'Menu', theme: 'Dark mode', other: '中文', otherLabel: '以中文閱讀這個頁面', otherPath: '/', otherLang: 'zh-Hant-TW' },
  hero: {
    eyebrow: 'CycleUni',
    title: 'Making books and classes on campus flow more smoothly.',
    lead: 'CycleUni is a team of computing students building services for university students and teachers: UniBooks helps second-hand textbooks find their next owner, and UniCou brings attendance, questions and answers back into one class.',
    primary: 'See our products',
    secondary: 'GitHub',
  },
  products: {
    title: 'Products',
    intro: 'Each product has its own site and help centre, with guides, answers to common questions and its terms.',
    items: [
      {
        id: 'unibooks',
        name: 'UniBooks',
        page: '/en/unibooks/',
        more: 'More about UniBooks',
        icon: '/products/unibooks.svg',
        iconDark: '/products/unibooks-dark.svg',
        live: true,
        status: 'Live',
        summary: 'Second-hand textbook search and matching for university students in Taiwan',
        body: 'Find the textbook you need by ISBN, title or course. Every seller of the same book is on one page, so you can compare condition and price, then arrange a meet-up on campus with a classmate through in-app messages.',
        points: [
          { title: 'ISBN search', text: 'All sellers of one book on one page' },
          { title: 'Restock alerts', text: 'Hear the moment someone lists a book nobody had' },
          { title: 'No fees for meet-ups', text: 'No commission and no listing fee' },
          { title: 'Student verification', text: 'Confirmed with a .edu.tw school email' },
        ],
        links: [
          { label: 'Go to UniBooks', href: 'https://unibooks.app/' },
          { label: 'Help centre', href: 'https://unibooks.app/about/en/' },
          { label: 'GitHub', href: `${GITHUB}/UniBooks` },
        ],
      },
      {
        id: 'unicou',
        name: 'UniCou',
        page: '/en/unicou/',
        more: 'More about UniCou',
        icon: '/products/unicou.svg',
        iconDark: '/products/unicou-dark.svg',
        live: true,
        status: 'Live',
        summary: 'Live class interaction for universities',
        body: 'Once a teacher creates a course and imports the class list, every class adds its attendance, questions and answers to the same course, ready to export at the end. Students check in, answer and see the correct answers and their own record on their phones. Available on iOS, Android and the web.',
        points: [
          { title: 'Attendance', text: 'On time or late by the server clock, with optional GPS' },
          { title: 'Live answers', text: 'Questions reach phones at once, with votes updating live' },
          { title: 'Exams and homework', text: 'Scored papers, automatic marking and marking by hand' },
          { title: 'Grade export', text: 'Attendance, answers and grades as CSV or Excel' },
        ],
        links: [
          { label: 'Go to UniCou', href: 'https://unicou.app/' },
          { label: 'Help centre', href: 'https://unicou.app/about/en/' },
          { label: 'GitHub', href: `${GITHUB}/UniCou` },
        ],
      },
    ],
  },
  account: {
    title: 'CycleUni account',
    intro: 'The sign-in and identity platform that CycleUni’s services share. One account gives you the same ways to sign in across our services, and you manage the account and its sign-in methods in one place.',
    methodsLabel: 'Ways to sign in',
    methods: ['Email and password', 'Google', 'Apple', 'Passkeys'],
    button: 'Open your account',
    note: 'UniCou already signs in with a CycleUni account; moving UniBooks to it is still in progress.',
  },
  principles: {
    title: 'How we work',
    items: [
      { title: 'Start in the classroom', text: 'We are students ourselves. Our products start from real problems on campus: textbooks used for one term, and a single class spread across several tools.' },
      { title: 'Take only what we need', text: 'When you sign in with Google, we receive only the basics needed to create your account, such as your email and name, and no other Google data.' },
      { title: 'Open source code', text: 'The source code of UniBooks and UniCou is on GitHub for anyone to read.' },
    ],
  },
  team: {
    title: 'Team',
    intro: 'CycleUni is built and run by a team of computing students.',
    name: '周恭煥',
    role: 'Product development',
    bio: 'Information management student at Chihlee University of Technology, and the developer of UniBooks and UniCou.',
    github: 'https://github.com/kenchou2006',
  },
  contact: {
    title: 'Contact us',
    intro: 'Ideas, criticism and encouragement are all welcome. For questions about an account or a product, that product’s address is the fastest way.',
    rows: [
      { label: 'CycleUni', text: 'support@cycleuni.com', href: 'mailto:support@cycleuni.com' },
      { label: 'UniBooks', text: 'support@unibooks.app', href: 'mailto:support@unibooks.app' },
      { label: 'UniCou', text: 'support@unicou.app', href: 'mailto:support@unicou.app' },
      { label: 'GitHub', text: 'github.com/CycleUni', href: GITHUB },
    ],
  },
  footer: { label: 'Footer', tagline: 'Software for university campuses', copyright: '© 2026 CycleUni', overview: 'Overview', company: 'CycleUni', contact: 'Contact us', terms: 'Terms of Service', termsHref: '/about/en/terms', privacy: 'Privacy Policy', privacyHref: '/about/en/privacy' },
  notFound: { title: 'Page not found', text: 'There is nothing at this address. It may have moved, or there may be a typo.', home: 'Back to the home page' },
};
