// All words on the website, one object per language. How they should sound: docs/tone.md. The pages render from these only, so the two languages always have the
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
  /** entries: the label in front of the hero's three ways in, one per audience (start.items below). */
  hero: { eyebrow: string; title: string; lead: string; primary: string; entries: string };
  /** all: the link to the products overview page (/products/). */
  products: { title: string; intro: string; all: string; items: Product[] };
  account: { title: string; intro: string; methodsLabel: string; methods: string[]; button: string; note: string };
  /** How we work: shown on the team page (/team/), not on the home page. */
  principles: { title: string; items: Point[] };
  /** Data and security: only facts the published privacy statements (cycleuni.com/about/privacy, unibooks.app/about/privacy,
   * unicou.app/about/privacy) state. Change those first, then here. */
  security: { title: string; intro: string; items: Point[]; linksLabel: string; links: { label: string; href: string }[]; note: string };
  /** Where to start, by who you are: students, teachers, schools. id is the item's anchor (/#students), linked from the hero,
   * the footer and other pages. No partners, prices or plans that are not real. */
  start: { title: string; intro: string; faq: string; items: (Point & { id: 'students' | 'teachers' | 'schools'; links: { label: string; href: string }[] })[] };
  /** more: the link to the team page (/team/). */
  team: { title: string; intro: string; name: string; role: string; bio: string; github: string; more: string };
  /** The support addresses, listed in the footer of every page. title also labels the home page's link to /contact/. */
  contact: { title: string; rows: { label: string; text: string; href: string }[] };
  /** The home page's last block, above the footer: one line and a way into each product. */
  closing: { title: string; links: { label: string; href: string }[] };
  footer: {
    label: string;
    /** The line under the footer's wordmark (the second half of the home page title). */
    tagline: string;
    copyright: string;
    /** The link to a product's page on this site. */
    overview: string;
    company: string;
    /** The questions page (/faq/), and the home page's parts for teachers and schools and for data and security. */
    faq: string;
    schools: string;
    security: string;
    /** The milestones page and the brand assets page. */
    changelog: string;
    changelogHref: string;
    brand: string;
    brandHref: string;
    contact: string;
    /** The footer links to the products overview and the contact page. */
    products: string;
    contactPage: string;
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
  description: 'CycleUni 由大學生開發與營運，產品有二手教科書平台 UniBooks、課堂即時互動平台 UniCou，以及共用的 CycleUni 帳號。',
  skip: '跳到主要內容',
  ogAlt: 'CycleUni 易校網：UniBooks 與 UniCou',
  nav: { products: '產品', account: '帳號', team: '團隊', contact: '聯絡', menu: '選單', theme: '深色模式', other: 'English', otherLabel: 'Read this page in English', otherPath: '/en/', otherLang: 'en' },
  hero: {
    eyebrow: 'CycleUni 易校網',
    title: '讓校園裡的書與課，流通得更順。',
    lead: 'CycleUni 做給大專院校師生使用的服務：UniBooks 讓二手教科書找到下一位主人，UniCou 讓點名、提問與作答回到同一堂課裡。',
    primary: '看看我們的產品',
    entries: '你是',
  },
  products: {
    title: '產品',
    intro: '兩個產品都已上線。點進產品頁看完整介紹，或在產品總覽把兩者並排比較。',
    all: '所有產品與比較',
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
          { title: '學生驗證', text: '以 .edu.tw 校園信箱確認在學身分' },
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
        body: '教師開課、匯入名單後，每一堂課的點名、提問與作答紀錄都累積在同一門課裡，課後一次匯出；學生用手機簽到、作答，查看正解與自己的紀錄。目前提供網頁版，iOS 與 Android App 正在準備上架。',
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
      { title: '從教室出發', text: '產品從校園裡真實的麻煩開始：一學期就用完的教科書，一堂課要切換好幾個工具。' },
      { title: '把資料說清楚', text: '我們拿哪些資料、怎麼保護、你可以怎麼刪除，都寫在下方的「資料與安全」與各產品的隱私權聲明裡。' },
      { title: '原始碼公開', text: 'UniBooks 與 UniCou 的原始碼放在 GitHub 上，任何人都可以檢視。' },
    ],
  },
  security: {
    title: '資料與安全',
    intro: '以下摘自我們公開的隱私權聲明，完整內容與你的權利寫在聲明裡。',
    items: [
      { title: '登入只拿基本資料', text: '以 Google 登入時，我們只取得帳號識別碼、Email、姓名與頭像，不會存取你的 Gmail、雲端硬碟、聯絡人或日曆。Google 使用者資料不用於廣告、不出售，也不用來訓練 AI 模型。' },
      { title: '密碼與通行密鑰', text: '密碼只以雜湊保存，我們讀不到原始密碼。用通行密鑰登入時，私密金鑰留在你的裝置或密碼管理工具裡，我們拿不到。' },
      { title: '傳輸與敏感操作', text: '全站使用 HTTPS。變更密碼、新增或移除登入方式、刪除帳號這類操作，都要先近期登入。' },
      { title: '不販售個人資料', text: '我們不販售、出租或轉讓你的個人資料。主機與資料庫使用 Cloudflare，系統郵件由 Mailjet 寄送。' },
      { title: '學生身分驗證', text: 'UniBooks 在交易前以 .edu.tw 校園信箱確認在學身分，並定期重新驗證。驗證資料只用在驗證上。' },
      { title: '隨時刪除帳號', text: 'CycleUni 帳號可以在帳號中心隨時刪除，Email、姓名、密碼與登入方式會立即清除；安全稽核紀錄保留 365 天，只帶內部帳號編號。' },
    ],
    linksLabel: '隱私權聲明',
    links: [
      { label: 'CycleUni 帳號', href: '/about/privacy' },
      { label: 'UniBooks', href: 'https://unibooks.app/about/privacy' },
      { label: 'UniCou', href: 'https://unicou.app/about/privacy' },
    ],
    note: '想查閱、更正或刪除你的個人資料，寄信到 support@cycleuni.com；UniBooks 與 UniCou 的資料，寄到各自的客服信箱最快。',
  },
  start: {
    title: '從這裡開始',
    intro: '依你的身分，看看第一步做什麼。',
    faq: '常見問題',
    items: [
      {
        id: 'students',
        title: '學生',
        text: '找課本或賣書，用 UniBooks：搜尋不用登入，刊登、下單與聊天前再驗證 .edu.tw 校園信箱。老師用 UniCou 上課，就用老師名單上的 Email 登入，課程會自動出現。',
        links: [
          { label: '前往 UniBooks', href: 'https://unibooks.app/' },
          { label: 'UniCou 新手上路', href: 'https://unicou.app/about/guide/getting-started' },
        ],
      },
      {
        id: 'teachers',
        title: '教師與助教',
        text: '在 unicou.app 登入後送出教師申請，通過就能開課。可以先用示範版看看一堂課怎麼進行，使用上的問題寫信到下面的信箱。',
        links: [
          { label: '試用示範版', href: 'https://unicou.app/about/demo/app/' },
          { label: '教師指南', href: 'https://unicou.app/about/guide/teachers' },
          { label: 'support@unicou.app', href: 'mailto:support@unicou.app' },
        ],
      },
      {
        id: 'schools',
        title: '學校與系所',
        text: '想在系所或學校推廣 UniBooks、UniCou，或討論合作方式，寫信到下面的信箱，寫下學校、單位與想做的事，我們會回信討論。',
        links: [{ label: 'support@cycleuni.com', href: 'mailto:support@cycleuni.com' }],
      },
    ],
  },
  team: {
    title: '團隊',
    intro: 'CycleUni 目前由一位大學生開發與營運。',
    name: '周恭煥',
    role: '產品開發',
    bio: '致理科技大學資訊管理系學生，開發了 UniBooks 與 UniCou。',
    github: 'https://github.com/kenchou2006',
    more: '認識團隊',
  },
  contact: {
    title: '聯絡我們',
    rows: [
      { label: 'CycleUni', text: 'support@cycleuni.com', href: 'mailto:support@cycleuni.com' },
      { label: 'UniBooks', text: 'support@unibooks.app', href: 'mailto:support@unibooks.app' },
      { label: 'UniCou', text: 'support@unicou.app', href: 'mailto:support@unicou.app' },
      { label: 'GitHub', text: 'github.com/CycleUni', href: GITHUB },
    ],
  },
  closing: {
    title: '從下一學期的書與下一堂課開始。',
    links: [
      { label: '前往 UniBooks', href: 'https://unibooks.app/' },
      { label: '前往 UniCou', href: 'https://unicou.app/' },
    ],
  },
  footer: { label: '頁尾', tagline: '給大學校園的軟體', copyright: '© 2026 CycleUni', overview: '產品介紹', company: 'CycleUni', faq: '常見問題', schools: '給學校與教師', security: '資料與安全', changelog: '更新紀錄', changelogHref: '/changelog/', brand: '品牌素材', brandHref: '/brand/', contact: '聯絡我們', products: '所有產品', contactPage: '所有聯絡方式', terms: '服務條款', termsHref: '/about/terms', privacy: '隱私權聲明', privacyHref: '/about/privacy' },
  notFound: { title: '找不到這個頁面', text: '這個網址沒有內容，頁面可能已經搬走或移除。', home: '回到首頁' },
};

export const en: Content = {
  lang: 'en',
  htmlLang: 'en',
  path: '/en/',
  title: 'CycleUni | Software for university campuses',
  description: 'CycleUni is built and run by a university student: UniBooks, a second-hand textbook platform, UniCou, a live class interaction platform, and the CycleUni account behind them.',
  skip: 'Skip to main content',
  ogAlt: 'CycleUni: UniBooks and UniCou',
  nav: { products: 'Products', account: 'Account', team: 'Team', contact: 'Contact', menu: 'Menu', theme: 'Dark mode', other: '中文', otherLabel: '以中文閱讀這個頁面', otherPath: '/', otherLang: 'zh-Hant-TW' },
  hero: {
    eyebrow: 'CycleUni',
    title: 'Making books and classes on campus flow more smoothly.',
    lead: 'CycleUni makes services for university students and teachers: UniBooks helps second-hand textbooks find their next owner, and UniCou brings attendance, questions and answers back into one class.',
    primary: 'See our products',
    entries: 'You are',
  },
  products: {
    title: 'Products',
    intro: 'Both products are live. Open a product page for the full picture, or compare the two side by side.',
    all: 'All products, side by side',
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
          { title: 'Restock alerts', text: 'Get told when someone lists a book nobody had' },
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
        body: 'Once a teacher creates a course and imports the class list, every class adds its attendance, questions and answers to the same course, ready to export at the end. Students check in, answer and see the correct answers and their own record on their phones. It runs on the web today, and iOS and Android apps are being prepared for the app stores.',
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
      { title: 'Start in the classroom', text: 'Our products start from real problems on campus: textbooks used for one term, and a single class spread across several tools.' },
      { title: 'Say plainly what we keep', text: 'What data we collect, how we protect it and how you can delete it are set out under “Data and security” below and in each product’s privacy policy.' },
      { title: 'Open source code', text: 'The source code of UniBooks and UniCou is on GitHub for anyone to read.' },
    ],
  },
  security: {
    title: 'Data and security',
    intro: 'All of this comes from our published privacy policies, which set out the full details and your rights.',
    items: [
      { title: 'Sign-in takes only the basics', text: 'When you sign in with Google, we receive your account ID, email, name and profile picture, and never touch your Gmail, Drive, contacts or calendar. Google user data is not used for ads, not sold and not used to train AI models.' },
      { title: 'Passwords and passkeys', text: 'Passwords are stored only as hashes, so we cannot read them. With a passkey, the private key stays on your device or in your password manager, out of our reach.' },
      { title: 'Connections and sensitive steps', text: 'The whole site uses HTTPS. Changing your password, adding or removing a sign-in method and deleting your account all need a recent sign-in.' },
      { title: 'We don’t sell your data', text: 'We do not sell, rent or hand over your personal data. Hosting and databases run on Cloudflare, and system emails are sent by Mailjet.' },
      { title: 'Student verification', text: 'Before trading, UniBooks confirms that you are a current student with a .edu.tw school email, and checks again from time to time. Verification data is used only for verification.' },
      { title: 'Delete your account any time', text: 'You can delete your CycleUni account in the account centre at any time. Your email, name, password and sign-in methods are cleared at once; security audit records, carrying only an internal account number, are kept for 365 days.' },
    ],
    linksLabel: 'Privacy policies',
    links: [
      { label: 'CycleUni account', href: '/about/en/privacy' },
      { label: 'UniBooks', href: 'https://unibooks.app/about/en/privacy' },
      { label: 'UniCou', href: 'https://unicou.app/about/en/privacy' },
    ],
    note: 'To see, correct or delete your personal data, write to support@cycleuni.com. For data in UniBooks or UniCou, that product’s support address is the fastest way.',
  },
  start: {
    title: 'Where to start',
    intro: 'The first step depends on who you are.',
    faq: 'Common questions',
    items: [
      {
        id: 'students',
        title: 'Students',
        text: 'To find or sell a textbook, use UniBooks: searching needs no account, and you verify a .edu.tw school email before you list, order or chat. If your teacher runs a class on UniCou, sign in with the email on the class list and the course is there.',
        links: [
          { label: 'Go to UniBooks', href: 'https://unibooks.app/' },
          { label: 'Getting started with UniCou', href: 'https://unicou.app/about/en/guide/getting-started' },
        ],
      },
      {
        id: 'teachers',
        title: 'Teachers and teaching assistants',
        text: 'Sign in at unicou.app and send a teacher application; once it is approved you can create courses. Try the demo first to see how a class runs, and send questions to the address below.',
        links: [
          { label: 'Try the demo', href: 'https://unicou.app/about/demo/app/' },
          { label: 'Guide for teachers', href: 'https://unicou.app/about/en/guide/teachers' },
          { label: 'support@unicou.app', href: 'mailto:support@unicou.app' },
        ],
      },
      {
        id: 'schools',
        title: 'Schools and departments',
        text: 'To introduce UniBooks or UniCou in your department or school, or to talk about working together, write to the address below with your school, your unit and what you have in mind, and we’ll reply.',
        links: [{ label: 'support@cycleuni.com', href: 'mailto:support@cycleuni.com' }],
      },
    ],
  },
  team: {
    title: 'Team',
    intro: 'CycleUni is currently built and run by one university student.',
    name: '周恭煥',
    role: 'Product development',
    bio: 'Information management student at Chihlee University of Technology, and the developer of UniBooks and UniCou.',
    github: 'https://github.com/kenchou2006',
    more: 'More about the team',
  },
  contact: {
    title: 'Contact us',
    rows: [
      { label: 'CycleUni', text: 'support@cycleuni.com', href: 'mailto:support@cycleuni.com' },
      { label: 'UniBooks', text: 'support@unibooks.app', href: 'mailto:support@unibooks.app' },
      { label: 'UniCou', text: 'support@unicou.app', href: 'mailto:support@unicou.app' },
      { label: 'GitHub', text: 'github.com/CycleUni', href: GITHUB },
    ],
  },
  closing: {
    title: 'Start with next term’s books and your next class.',
    links: [
      { label: 'Open UniBooks', href: 'https://unibooks.app/' },
      { label: 'Open UniCou', href: 'https://unicou.app/' },
    ],
  },
  footer: { label: 'Footer', tagline: 'Software for university campuses', copyright: '© 2026 CycleUni', overview: 'Overview', company: 'CycleUni', faq: 'Common questions', schools: 'For schools and teachers', security: 'Data and security', changelog: 'Milestones', changelogHref: '/en/changelog/', brand: 'Brand assets', brandHref: '/en/brand/', contact: 'Contact us', products: 'All products', contactPage: 'All the ways to reach us', terms: 'Terms of Service', termsHref: '/about/en/terms', privacy: 'Privacy Policy', privacyHref: '/about/en/privacy' },
  notFound: { title: 'Page not found', text: 'There is nothing at this address. The page may have moved or been removed.', home: 'Back to the home page' },
};
