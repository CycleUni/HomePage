// The words of the products overview (/products/), team (/team/), contact (/contact/) and questions (/faq/) pages, with their
// /en/ versions.
// The home page keeps a short summary of each and links here. Facts come from the products' own about pages and FAQs
// (CycleUni/UniBooks-About and CycleUni/UniCou-About docs/us.md, team.md, faq.md), the products' pages on this site
// (products.ts) and the owner's own words: the team is one university student (「目前由一位大學生開發與營運」), never
// "a group of students". Change those first, then here. Nothing here invents members, numbers, reply times or channels.
import type { Lang } from './content';

interface Point {
  title: string;
  text: string;
}
interface Link {
  label: string;
  href: string;
}

export interface ProductsPageText {
  title: string;
  description: string;
  /** This page's name in the breadcrumb. */
  crumb: string;
  headline: string;
  lead: string;
  listTitle: string;
  listIntro: string;
  /** The link to the product's own page on this site. */
  more: string;
  compareTitle: string;
  compareIntro: string;
  /** One row per question, one cell per product, in the order UniBooks, UniCou. */
  compareHead: string;
  compareRows: { label: string; unibooks: string; unicou: string }[];
  helpLabel: string;
  accountTitle: string;
  accountText: string;
  accountLink: Link;
  nextTitle: string;
  next: (Point & { link: Link })[];
}

export interface TeamPageText {
  title: string;
  description: string;
  /** This page's name in the breadcrumb. */
  crumb: string;
  headline: string;
  lead: string;
  memberTitle: string;
  member: { name: string; role: string; school: string; text: string; github: string };
  builtTitle: string;
  builtIntro: string;
  built: (Point & { link: Link })[];
  whyTitle: string;
  why: Point[];
  howTitle: string;
  /** Stands in for the home page's 「把資料說清楚」 text, which points to a section below it on the home page. */
  howNote: string;
  howLink: Link;
  timelineTitle: string;
  timelineIntro: string;
  timelineMore: Link;
  contactTitle: string;
  contactText: string;
  contactLink: Link;
}

export interface ContactPageText {
  title: string;
  description: string;
  /** This page's name in the breadcrumb. */
  crumb: string;
  headline: string;
  lead: string;
  topicsTitle: string;
  topicsIntro: string;
  topics: { title: string; text: string; email: string; links: Link[] }[];
  /** The button beside each address, and what it says for a moment once the address is copied. */
  copy: string;
  copied: string;
  schoolsTitle: string;
  schoolsText: string;
  schoolsLink: Link;
  privacyTitle: string;
  privacyText: string;
  tipsTitle: string;
  tipsIntro: string;
  tips: string[];
  moreTitle: string;
  more: (Point & { link: Link })[];
}

export interface FaqPageText {
  title: string;
  description: string;
  /** This page's name in the breadcrumb. */
  crumb: string;
  headline: string;
  lead: string;
  /** One group per audience. Answers stay to what someone needs before starting; how-to questions belong to the products'
   * help centres. Each answer's source is in the comment above it. */
  groups: { title: string; items: { q: string; a: string; links?: Link[] }[] }[];
  moreTitle: string;
  moreText: string;
  more: Link[];
}

export const productsPage: Record<Lang, ProductsPageText> = {
  'zh-TW': {
    title: '產品｜CycleUni 易校網',
    description: 'CycleUni 的產品：二手教科書平台 UniBooks 與課堂即時互動平台 UniCou，各自給誰用、做什麼、在哪些平台、怎麼登入與收不收費。',
    crumb: '產品',
    headline: '做給大專院校師生使用的產品。',
    lead: 'UniBooks 讓二手教科書在同學之間找到下一位主人，UniCou 讓一堂課的點名、提問與作答留在同一門課裡。產品都由 CycleUni 開發與營運。',
    listTitle: '產品一覽',
    listIntro: '每個產品都有自己的網站與說明中心；這裡先告訴你它們各自做什麼。',
    more: '產品介紹',
    compareTitle: '比較一下',
    compareIntro: '每個產品解決不同的事，可以只用你需要的。',
    compareHead: '項目',
    compareRows: [
      { label: '給誰用', unibooks: '台灣大專院校的學生', unicou: '大專院校的教師、助教與學生' },
      { label: '用來做什麼', unibooks: '找二手教科書、比較書況與價格、和同校同學約校園面交', unicou: '點名簽到、課堂即時作答、考試與作業、成績匯出' },
      { label: '平台', unibooks: '網頁版，可以加到手機主畫面', unicou: '網頁版；iOS 與 Android App 準備上架中' },
      { label: '登入', unibooks: 'Email 與密碼、Google 或通行密鑰；刊登、下單與聊天前要驗證 .edu.tw 校園信箱', unicou: 'CycleUni 帳號：Email 與密碼、Google、Apple 或通行密鑰' },
      { label: '費用', unibooks: '不收上架費與手續費，也不向買賣雙方抽成', unicou: '目前教師與學生都可以免費使用' },
    ],
    helpLabel: '說明中心',
    accountTitle: '共用的 CycleUni 帳號',
    accountText: 'CycleUni 帳號是我們各項服務共用的登入與身分平台。UniCou 已經用 CycleUni 帳號登入；UniBooks 改用 CycleUni 帳號的整合還在進行中，完成前仍用 UniBooks 自己的帳號。',
    accountLink: { label: '前往帳號中心', href: '/account' },
    nextTitle: '接下來',
    next: [
      { title: '學校與教師', text: '想在課堂上用 UniCou，或在系所推廣 UniBooks，看看怎麼開始。', link: { label: '學校與系所合作', href: '/contact/#schools' } },
      { title: '資料與安全', text: '我們拿哪些資料、怎麼保護，摘自公開的隱私權聲明。', link: { label: '資料與安全', href: '/#security' } },
      { title: '一路走來', text: '產品從開始開發到上線的重要時刻。', link: { label: '更新紀錄', href: '/changelog/' } },
    ],
  },
  en: {
    title: 'Products | CycleUni',
    description: 'CycleUni’s products: UniBooks, a second-hand textbook platform, and UniCou, a live class interaction platform. Who each is for, what it does, where it runs, how you sign in and what it costs.',
    crumb: 'Products',
    headline: 'Products made for university students and teachers.',
    lead: 'UniBooks helps second-hand textbooks find their next owner among classmates, and UniCou keeps a class’s attendance, questions and answers in one course. Every product here is built and run by CycleUni.',
    listTitle: 'Our products',
    listIntro: 'Each product has its own site and help centre. Here is what each one does.',
    more: 'Product page',
    compareTitle: 'Side by side',
    compareIntro: 'Each product solves a different thing, and you can use just the ones you need.',
    compareHead: 'Question',
    compareRows: [
      { label: 'Who it’s for', unibooks: 'University students in Taiwan', unicou: 'University teachers, teaching assistants and students' },
      { label: 'What it does', unibooks: 'Find second-hand textbooks, compare condition and price, and meet a classmate on campus', unicou: 'Attendance, live answers in class, exams and homework, grade export' },
      { label: 'Where it runs', unibooks: 'On the web, and you can add it to your phone’s home screen', unicou: 'On the web; iOS and Android apps are being prepared for the app stores' },
      { label: 'Signing in', unibooks: 'Email and password, Google or a passkey; a .edu.tw school email is verified before you list, order or chat', unicou: 'A CycleUni account: email and password, Google, Apple or a passkey' },
      { label: 'Cost', unibooks: 'No listing fee, no transaction fee and no commission from buyers or sellers', unicou: 'Free for teachers and students for now' },
    ],
    helpLabel: 'Help centre',
    accountTitle: 'One CycleUni account',
    accountText: 'The CycleUni account is the sign-in and identity platform our services share. UniCou already signs in with it; moving UniBooks to it is still in progress, and until then UniBooks keeps its own accounts.',
    accountLink: { label: 'Open your account', href: '/account' },
    nextTitle: 'Next',
    next: [
      { title: 'Schools and teachers', text: 'How to start with UniCou in your classes, or bring UniBooks to your department.', link: { label: 'Schools and departments', href: '/en/contact/#schools' } },
      { title: 'Data and security', text: 'What data we collect and how we protect it, from our published privacy policies.', link: { label: 'Data and security', href: '/en/#security' } },
      { title: 'How we got here', text: 'The main moments, from the first line of code to going live.', link: { label: 'Milestones', href: '/en/changelog/' } },
    ],
  },
};

export const teamPage: Record<Lang, TeamPageText> = {
  'zh-TW': {
    title: '團隊｜CycleUni 易校網',
    description: 'CycleUni 目前由一位大學生開發與營運：認識做 UniBooks、UniCou 與 CycleUni 帳號的人，為什麼做、怎麼做，以及一路走來的重要時刻。',
    crumb: '團隊',
    headline: '目前由一位大學生開發與營運。',
    lead: 'UniBooks、UniCou 與 CycleUni 帳號，從規劃、寫程式到上線後的維護，目前都由同一位大學生負責。',
    memberTitle: '成員',
    member: {
      name: '周恭煥',
      role: '產品開發',
      school: '致理科技大學資訊管理系學生',
      text: '想讓校園裡的資源流通得更順暢，所以開發了二手教科書平台 UniBooks；想讓課堂上的點名、提問與回饋更順暢，所以開發了課堂即時互動平台 UniCou。之後又做了各服務共用的 CycleUni 帳號。',
      github: 'https://github.com/kenchou2006',
    },
    builtTitle: '做了什麼',
    builtIntro: '每一項都由同一個人設計、開發與維護。',
    built: [
      { title: 'UniBooks', text: '二手教科書搜尋與媒合平台。前端用 Angular，後端執行於 Cloudflare Workers，原始碼公開在 GitHub。', link: { label: '了解 UniBooks', href: '/unibooks/' } },
      { title: 'UniCou', text: '課堂即時互動平台。用 Flutter 一份程式碼做出 iOS、Android 與網頁版，後端在 Cloudflare Workers，課堂即時互動由 Durable Objects 負責。', link: { label: '了解 UniCou', href: '/unicou/' } },
      { title: 'CycleUni 帳號', text: '各服務共用的登入與身分平台，支援 Email 與密碼、Google、Apple 與通行密鑰，執行於 Cloudflare Workers。', link: { label: '前往帳號中心', href: '/account' } },
      { title: '說明中心與這個網站', text: '各產品的使用說明、常見問題與條款，CycleUni 帳號的服務條款與隱私權聲明，以及 cycleuni.com。', link: { label: '品牌素材', href: '/brand/' } },
    ],
    whyTitle: '為什麼做',
    why: [
      { title: '一學期就用完的教科書', text: '必修課的指定教科書一本動輒上千元，用一學期就擱在書架上；想在社團貼文裡找學長姐的二手書，又很容易被淹沒。UniBooks 用 ISBN 把同一本書的所有賣家放在同一頁，搜書、比價與聯繫都在同一個地方。' },
      { title: '一堂課要切換好幾個工具', text: '點名用一個系統，課堂提問用另一個，最後再把各處的紀錄整理成成績表；學生也要記得在哪裡簽到、在哪裡作答。UniCou 讓每一堂課的點名與作答紀錄都累積在同一門課裡，期末一次匯出。' },
    ],
    howTitle: '怎麼做事',
    howNote: '我們拿哪些資料、怎麼保護、你可以怎麼刪除，都寫在首頁的「資料與安全」與各產品的隱私權聲明裡。',
    howLink: { label: '資料與安全', href: '/#security' },
    timelineTitle: '一路走來',
    timelineIntro: '最近的幾個重要時刻，日期取自 GitHub 與網域註冊紀錄。',
    timelineMore: { label: '看完整的更新紀錄', href: '/changelog/' },
    contactTitle: '聯絡',
    contactText: '想聊合作、給意見或回報問題，都歡迎寫信。',
    contactLink: { label: '聯絡我們', href: '/contact/' },
  },
  en: {
    title: 'Team | CycleUni',
    description: 'CycleUni is currently built and run by one university student: who makes UniBooks, UniCou and the CycleUni account, why, how, and the main moments so far.',
    crumb: 'Team',
    headline: 'Currently built and run by one university student.',
    lead: 'One university student plans, builds and runs UniBooks, UniCou and the CycleUni account, from the first plan to looking after them once they are live.',
    memberTitle: 'Member',
    member: {
      name: '周恭煥',
      role: 'Product development',
      school: 'Information management student at Chihlee University of Technology',
      text: 'Wanting the things on campus to change hands more easily led to UniBooks, a second-hand textbook platform; wanting attendance, questions and feedback in class to run more smoothly led to UniCou, a live class interaction platform. Then came the CycleUni account that our services share.',
      github: 'https://github.com/kenchou2006',
    },
    builtTitle: 'What’s been built',
    builtIntro: 'Each one is designed, built and maintained by the same person.',
    built: [
      { title: 'UniBooks', text: 'A second-hand textbook search and matching platform. Angular on the front end, Cloudflare Workers behind it, and the source code is public on GitHub.', link: { label: 'More about UniBooks', href: '/en/unibooks/' } },
      { title: 'UniCou', text: 'A live class interaction platform. One Flutter code base makes the iOS, Android and web versions; the back end runs on Cloudflare Workers, with Durable Objects for live interaction in class.', link: { label: 'More about UniCou', href: '/en/unicou/' } },
      { title: 'CycleUni account', text: 'The sign-in and identity platform the services share, with email and password, Google, Apple and passkeys, running on Cloudflare Workers.', link: { label: 'Open your account', href: '/account' } },
      { title: 'Help centres and this site', text: 'The guides, answers and terms of each product, the CycleUni account’s terms and privacy policy, and cycleuni.com.', link: { label: 'Brand assets', href: '/en/brand/' } },
    ],
    whyTitle: 'Why',
    why: [
      { title: 'Textbooks used for one term', text: 'A set textbook for a required course can cost NT$1,000 or more and sits on a shelf after one term, while posts looking for a senior’s used copy get lost in club feeds. UniBooks puts every seller of the same ISBN on one page, so finding, comparing and contacting all happen in one place.' },
      { title: 'One class, several tools', text: 'Attendance in one system, questions in class in another, and then everything gathered into a grade sheet; students have to remember where to check in and where to answer. UniCou keeps every class’s attendance and answers in the same course, ready to export at the end of term.' },
    ],
    howTitle: 'How we work',
    howNote: 'What data we collect, how we protect it and how you can delete it are set out under “Data and security” on the home page and in each product’s privacy policy.',
    howLink: { label: 'Data and security', href: '/en/#security' },
    timelineTitle: 'How we got here',
    timelineIntro: 'The latest main moments, dated from GitHub and the domains’ registration records.',
    timelineMore: { label: 'See all milestones', href: '/en/changelog/' },
    contactTitle: 'Contact',
    contactText: 'To talk about working together, share an idea or report a problem, write to us.',
    contactLink: { label: 'Contact us', href: '/en/contact/' },
  },
};

export const contactPage: Record<Lang, ContactPageText> = {
  'zh-TW': {
    title: '聯絡我們｜CycleUni 易校網',
    description: '聯絡 CycleUni：UniBooks、UniCou 與 CycleUni 帳號各有客服信箱，學校與系所合作、個人資料請求該寄到哪裡，寫信時附上什麼最快。',
    crumb: '聯絡',
    headline: '有問題、有想法，都歡迎寫信給我們。',
    lead: '想法、批評與鼓勵都歡迎。寄到負責那件事的信箱最快，下面依主題列出各個信箱。',
    copy: '複製',
    copied: '已複製',
    topicsTitle: '寄到哪裡',
    topicsIntro: '不確定該寄哪一個，就寄 support@cycleuni.com。',
    topics: [
      {
        title: 'UniBooks',
        text: '帳號、刊登、交易與檢舉，以及你在 UniBooks 的個人資料。',
        email: 'support@unibooks.app',
        links: [
          { label: '常見問題', href: 'https://unibooks.app/about/faq' },
          { label: '說明中心', href: 'https://unibooks.app/about/' },
        ],
      },
      {
        title: 'UniCou',
        text: '帳號、課程、點名與作答、教師身分，以及你在 UniCou 的個人資料。',
        email: 'support@unicou.app',
        links: [
          { label: '常見問題', href: 'https://unicou.app/about/faq' },
          { label: '教師指南', href: 'https://unicou.app/about/guide/teachers' },
        ],
      },
      {
        title: 'CycleUni 帳號與其他事',
        text: 'CycleUni 帳號的登入與刪除、帳號的個人資料、學校與系所合作，以及其他任何事。',
        email: 'support@cycleuni.com',
        links: [
          { label: '帳號中心', href: '/account' },
          { label: '隱私權聲明', href: '/about/privacy' },
        ],
      },
    ],
    schoolsTitle: '學校與系所合作',
    schoolsText: '想在系所或學校推廣 UniBooks、UniCou，或討論合作方式，寄信到 support@cycleuni.com，寫下學校、單位與想做的事，我們會回信討論。教師想先自己試試，可以在 unicou.app 登入後點「成為教師」，直接開課。',
    schoolsLink: { label: '了解 UniCou', href: '/unicou/' },
    privacyTitle: '個人資料',
    privacyText: '想查閱、更正或刪除你的個人資料，寄信到 support@cycleuni.com；UniBooks 與 UniCou 的資料，寄到各自的客服信箱最快。我們怎麼處理你的資料，寫在各自的隱私權聲明裡。',
    tipsTitle: '寫信時附上',
    tipsIntro: '附上這些，可以少一次來回確認。',
    tips: [
      '用的是哪個產品；學校合作或課程問題，再加上學校與系所',
      '登入用的 Email',
      '發生了什麼、在哪個畫面，可以的話附上截圖',
    ],
    moreTitle: '其他管道',
    more: [
      { title: '常見問題', text: '費用、帳號、教師開課與資料存放，先看看有沒有你要的答案。', link: { label: '常見問題', href: '/faq/' } },
      { title: 'GitHub', text: 'UniBooks 與 UniCou 的原始碼都在 CycleUni 的 GitHub 上，任何人都可以檢視。', link: { label: 'github.com/CycleUni', href: 'https://github.com/CycleUni' } },
      { title: '品牌素材', text: '要在文章或簡報裡介紹 CycleUni 或我們的產品，標誌可以在品牌素材頁下載。', link: { label: '品牌素材', href: '/brand/' } },
    ],
  },
  en: {
    title: 'Contact us | CycleUni',
    description: 'Contact CycleUni: UniBooks, UniCou and the CycleUni account each have a support address. Where to write about schools and personal data, and what to include for the fastest answer.',
    crumb: 'Contact',
    headline: 'Questions or ideas, we’d like to hear them.',
    lead: 'Ideas, criticism and encouragement are all welcome. The address that looks after the thing you need is the fastest way, and each topic’s address is below.',
    copy: 'Copy',
    copied: 'Copied',
    topicsTitle: 'Where to write',
    topicsIntro: 'Not sure which one? Write to support@cycleuni.com.',
    topics: [
      {
        title: 'UniBooks',
        text: 'Your account, listings, trades and reports, and your personal data in UniBooks.',
        email: 'support@unibooks.app',
        links: [
          { label: 'Common questions', href: 'https://unibooks.app/about/en/faq' },
          { label: 'Help centre', href: 'https://unibooks.app/about/en/' },
        ],
      },
      {
        title: 'UniCou',
        text: 'Your account, courses, attendance and answers, the teacher role, and your personal data in UniCou.',
        email: 'support@unicou.app',
        links: [
          { label: 'Common questions', href: 'https://unicou.app/about/en/faq' },
          { label: 'Guide for teachers', href: 'https://unicou.app/about/en/guide/teachers' },
        ],
      },
      {
        title: 'CycleUni account and anything else',
        text: 'Signing in to or deleting a CycleUni account, the account’s personal data, working with schools and departments, and anything else.',
        email: 'support@cycleuni.com',
        links: [
          { label: 'Account centre', href: '/account' },
          { label: 'Privacy Policy', href: '/about/en/privacy' },
        ],
      },
    ],
    schoolsTitle: 'Schools and departments',
    schoolsText: 'To introduce UniBooks or UniCou in your department or school, or to talk about working together, write to support@cycleuni.com with your school, your unit and what you have in mind, and we’ll reply. Teachers who want to try it first can sign in at unicou.app, tap “Become a teacher” and open a course.',
    schoolsLink: { label: 'More about UniCou', href: '/en/unicou/' },
    privacyTitle: 'Personal data',
    privacyText: 'To see, correct or delete your personal data, write to support@cycleuni.com. For data in UniBooks or UniCou, that product’s support address is the fastest way. How we handle your data is set out in each privacy policy.',
    tipsTitle: 'What to include',
    tipsIntro: 'Including these saves a round of questions.',
    tips: [
      'Which product you use; for schools or courses, your school and department too',
      'The email you sign in with',
      'What happened and on which screen, with a screenshot if you can',
    ],
    moreTitle: 'Elsewhere',
    more: [
      { title: 'Common questions', text: 'Cost, accounts, opening a course and where data is kept: your answer may already be there.', link: { label: 'Common questions', href: '/en/faq/' } },
      { title: 'GitHub', text: 'The source code of UniBooks and UniCou is on CycleUni’s GitHub for anyone to read.', link: { label: 'github.com/CycleUni', href: 'https://github.com/CycleUni' } },
      { title: 'Brand assets', text: 'To present CycleUni or our products in an article or a talk, download the logos from the brand assets page.', link: { label: 'Brand assets', href: '/en/brand/' } },
    ],
  },
};

export const faqPage: Record<Lang, FaqPageText> = {
  'zh-TW': {
    title: '常見問題｜CycleUni 易校網',
    description: 'UniBooks 與 UniCou 要不要付費、要不要下載 App、教師怎麼開課、資料存放在哪裡、怎麼刪除帳號，開始使用之前的常見問題。',
    crumb: '常見問題',
    headline: '開始使用之前，先看這幾題。',
    lead: '費用、帳號、教師開課與資料存放，答案都在這裡。操作步驟寫在各產品的說明中心。',
    groups: [
      {
        title: '一般',
        items: [
          // UniBooks-About faq.md 2; UniCou-About faq.md 2
          { q: '要付費嗎？', a: 'UniBooks 的校園面交不收上架費與手續費，也不向買賣雙方抽成。UniCou 目前教師與學生都可以免費使用。' },
          // products.ts platforms; UniCou store status as in docs/tone.md
          { q: '要下載 App 嗎？', a: '不用。UniBooks 與 UniCou 都是網頁版，用手機或電腦的瀏覽器打開就能使用。UniBooks 可以加到手機主畫面；UniCou 的 iOS 與 Android App 準備上架中。', links: [{ label: '比較產品', href: '/products/' }] },
          // accountText of the products overview, above
          { q: 'UniBooks 和 UniCou 用同一個帳號嗎？', a: '目前還是分開的。UniCou 用 CycleUni 帳號登入，UniBooks 用自己的帳號；UniBooks 改用 CycleUni 帳號的整合還在進行中。' },
        ],
      },
      {
        title: '學生',
        items: [
          // UniBooks-About faq.md 3, 6, 7
          { q: '沒有校園信箱，可以用 UniBooks 嗎？', a: '可以瀏覽和搜尋，不用登入；任何信箱也都能註冊。刊登、下單與聊天前要驗證 .edu.tw 校園信箱，之後每兩年重新驗證一次。', links: [{ label: 'UniBooks 新手上路', href: 'https://unibooks.app/about/guide/getting-started' }] },
          // UniBooks-About guide/listing.md; UniBooks client i18n nav.sell, sell.* (barcode scan, up to five photos, 0 元贈出)
          { q: '想賣書，怎麼刊登？', a: '驗證校園信箱後，在 UniBooks 點「賣書」，輸入 ISBN 或書名，或掃描書背條碼，書籍資訊會自動帶入。接著選書況、加上照片（最多 5 張）、填售價，就能上架；想送人可以選「0 元贈出」。', links: [{ label: '前往 UniBooks', href: 'https://unibooks.app/' }] },
          // UniCou-About guide/getting-started.md, guide/courses.md, guide/teacher/roster.md (a list with student numbers only)
          { q: '登入 UniCou，怎麼沒看到課程？', a: '要用老師名單上的那個 Email 登入，課程才會出現，通常是你的校園信箱。名單的邀請保留 90 天，課程持續上課時會自動延長；過期後可以請老師在名單續期，或輸入老師提供的 6 碼加課碼。', links: [{ label: '加入課程', href: 'https://unicou.app/about/guide/courses' }] },
        ],
      },
      {
        title: '教師與助教',
        items: [
          // UniCou-About guide/teachers.md 成為教師帳號
          { q: '怎麼在 UniCou 開課？', a: '登入後到「帳號」→「個人資料」點「成為教師」，選擇任教學校後送出，就能建立課程。同一個帳號仍可以用學生身分加入別人的課程。', links: [{ label: '教師指南', href: 'https://unicou.app/about/guide/teachers' }] },
          // UniCou-About faq.md 16, guide/teacher/course.md 3, guide/getting-started.md (first sign-in)
          { q: '學生要先註冊嗎？', a: '不用事先註冊。你匯入修課名單後，學生第一次用名單上的 Email 登入，就會直接進入課程。也可以在課堂上投影加課碼，讓學生自己加入。', links: [{ label: '名單與分組', href: 'https://unicou.app/about/guide/teacher/roster' }] },
          // UniCou-About privacy.md 2.4, faq.md 10
          { q: 'GPS 點名會一直讀取學生的位置嗎？', a: '不會。教師開啟 GPS 點名時，只在學生按下簽到的那一刻讀取一次位置，30 天後自動刪除。', links: [{ label: 'UniCou 隱私權聲明', href: 'https://unicou.app/about/privacy' }] },
        ],
      },
      {
        title: '帳號與資料',
        items: [
          // The three privacy statements, 利用地區
          { q: '資料存放在哪裡？', a: '存放在 Cloudflare 等服務供應商的系統中，可能位於台灣境內或境外。每個服務用了哪些供應商，列在各自的隱私權聲明裡。', links: [{ label: '資料與安全', href: '/#security' }] },
          // UniBooks-About privacy.md; UniCou-About faq.md 18, privacy.md 7, delete-account.md; About privacy.md 7
          { q: '怎麼刪除帳號？', a: 'UniCou 用的是 CycleUni 帳號，在帳號中心刪除，UniCou 裡的個人資料會一併刪除；課程中的作答與出缺席紀錄會留給教師作為成績依據，顯示為「已刪除的使用者」。UniBooks 的帳號是分開的，在 UniBooks 的「帳號設定」裡刪除。', links: [{ label: '帳號中心', href: '/account' }] },
        ],
      },
    ],
    moreTitle: '找其他答案',
    moreText: '說明中心有各功能的操作步驟；想直接問我們，聯絡頁列出了每個產品的信箱。',
    more: [
      { label: 'UniBooks 說明中心', href: 'https://unibooks.app/about/' },
      { label: 'UniCou 說明中心', href: 'https://unicou.app/about/' },
      { label: '聯絡我們', href: '/contact/' },
    ],
  },
  en: {
    title: 'Common questions | CycleUni',
    description: 'What UniBooks and UniCou cost, whether you need an app, how teachers open a course, where data is kept and how to delete an account.',
    crumb: 'Common questions',
    headline: 'A few answers before you start.',
    lead: 'Cost, accounts, opening a course and where data is kept are all here. Step-by-step guides are in each product’s help centre.',
    groups: [
      {
        title: 'General',
        items: [
          { q: 'Does it cost anything?', a: 'Meet-ups on campus through UniBooks have no listing fee, no transaction fee and no commission from buyers or sellers. UniCou is free for teachers and students for now.' },
          { q: 'Do I need to download an app?', a: 'No. UniBooks and UniCou both run on the web, in the browser on your phone or computer. You can add UniBooks to your phone’s home screen, and UniCou’s iOS and Android apps are being prepared for the app stores.', links: [{ label: 'Compare our products', href: '/en/products/' }] },
          { q: 'Do UniBooks and UniCou share one account?', a: 'Not yet. UniCou signs in with a CycleUni account and UniBooks has its own accounts; moving UniBooks to the CycleUni account is still in progress.' },
        ],
      },
      {
        title: 'Students',
        items: [
          { q: 'Can I use UniBooks without a school email?', a: 'You can browse and search without signing in, and any email works for an account. Before you list, order or chat, you verify a .edu.tw school email, and again every two years.', links: [{ label: 'Getting started with UniBooks', href: 'https://unibooks.app/about/en/guide/getting-started' }] },
          { q: 'How do I sell a book?', a: 'Once your school email is verified, go to “Sell” in UniBooks and enter the ISBN or title, or scan the barcode on the back; the book’s details are filled in for you. Then pick the condition, add up to 5 photos, set a price and list it. You can also choose “Give away for free”.', links: [{ label: 'Go to UniBooks', href: 'https://unibooks.app/' }] },
          { q: 'I’ve signed in to UniCou. Where is my course?', a: 'Sign in with the email on your teacher’s class list, usually your school email, and the course appears. The invitation stays open for 90 days and is extended automatically while the course is in use. If it has expired, ask your teacher to renew it on the class list, or enter the 6-character join code they give you.', links: [{ label: 'Joining a course', href: 'https://unicou.app/about/en/guide/courses' }] },
        ],
      },
      {
        title: 'Teachers and teaching assistants',
        items: [
          { q: 'How do I open a course on UniCou?', a: 'Sign in, go to “Account” → “Profile”, tap “Become a teacher”, choose your school and send it, and you can create courses. The same account can still join other people’s courses as a student.', links: [{ label: 'Guide for teachers', href: 'https://unicou.app/about/en/guide/teachers' }] },
          { q: 'Do students need to sign up first?', a: 'Not beforehand. Once you import the class list, students go straight into the course the first time they sign in with the email on it. You can also project a join code in class and let students add themselves.', links: [{ label: 'Class list and groups', href: 'https://unicou.app/about/en/guide/teacher/roster' }] },
          { q: 'Does GPS attendance keep reading students’ location?', a: 'No. When the teacher turns on GPS attendance, location is read once, at the moment a student taps “Check in”, and deleted automatically after 30 days.', links: [{ label: 'UniCou Privacy Policy', href: 'https://unicou.app/about/en/privacy' }] },
        ],
      },
      {
        title: 'Accounts and data',
        items: [
          { q: 'Where is data kept?', a: 'On the systems of Cloudflare and other service providers, which may be inside or outside Taiwan. Each service’s privacy policy lists the providers it uses.', links: [{ label: 'Data and security', href: '/en/#security' }] },
          { q: 'How do I delete my account?', a: 'UniCou uses your CycleUni account. Delete it in the account centre and your personal data in UniCou goes with it; answers and attendance in a course stay with the teacher as the basis for grades, shown as “Deleted user”. UniBooks accounts are separate and are deleted in “Account settings” in UniBooks.', links: [{ label: 'Account centre', href: '/account' }] },
        ],
      },
    ],
    moreTitle: 'More answers',
    moreText: 'The help centres have step-by-step guides for each feature. To ask us directly, the contact page lists each product’s address.',
    more: [
      { label: 'UniBooks help centre', href: 'https://unibooks.app/about/en/' },
      { label: 'UniCou help centre', href: 'https://unicou.app/about/en/' },
      { label: 'Contact us', href: '/en/contact/' },
    ],
  },
};
