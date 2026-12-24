// The product pages (/unibooks/, /unicou/ and their /en/ versions). Facts come from each product's own help centre
// (CycleUni/UniBooks-About, CycleUni/UniCou-About) and repository; the help centres stay the place for guides and answers,
// so these pages introduce and link out rather than repeat them.
// Screenshots (src/assets/shots/) are real: UniBooks' home page at unibooks.app (whole, and two 2x crops of its search area and
// its "can't find your textbook?" card), and UniCou screens from its user guide (CycleUni/UniCou-About docs/guide/images:
// t38-live-hotspot, s17-live-hotspot, s12-live-answered, s23-checkin-done, s13-live-revealed, t34-projector, s36-exam-result, t75-exam-stats,
// s51-timetable, and for the live-question walk-through t31-live-console-start, t33-live-revealed, s10-live-question,
// s11-live-selected), which show the real App on a sample course without the demo build's banner.
import type { Lang } from './content';
import { shotUrl } from '../lib/shots';

export interface Shot {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** browser: a window with an address bar; phone: a phone outline; plain: part of a screen in a hairline outline. */
  frame: 'browser' | 'phone' | 'plain';
  address?: string;
  /** Show no wider than about half the column (for a small part of a screen, so it isn't blown up). */
  narrow?: boolean;
}
/** A short walk-through of one task in real screens: the web App with the phone over its corner, stepping through the
 *  frames on its own while in view (src/scripts/demo.ts), with a pause button and the steps as buttons. Never moves with
 *  "reduce motion"; without JavaScript it shows the last frame. */
export interface Demo {
  /** What the whole walk-through shows, for screen readers (the screens themselves are drawn without alt text). */
  label: string;
  pause: string;
  play: string;
  steps: string[];
  /** Each frame: a screen for the web App and one for the phone (files in src/assets/shots/, same sizes as their kind), the
   *  step it belongs to, how long it stays, and where a tap lands as it starts (percent of that screen), if anywhere. */
  frames: { web: string; phone: string; step: number; ms: number; tap?: { on: 'web' | 'phone'; x: number; y: number } }[];
}
export interface ProductPage {
  slug: 'unibooks' | 'unicou';
  name: string;
  icon: string;
  iconDark: string;
  title: string;
  description: string;
  headline: string;
  lead: string;
  audienceTitle: string;
  audience: string;
  /** The screen beside the title on this page; shotPhone, a phone, is layered over its corner. Not a screen the features below
   *  show again. */
  shot: Shot;
  shotPhone?: Shot;
  /** The home page: one screen of each product in the hero, and another in its product row, so no picture shows twice there.
   *  rowPhone, a phone, is layered over the row's screen. */
  heroShot: Shot;
  rowShot: Shot;
  rowPhone?: Shot;
  /** Where the screens come from, under the features. */
  shotsNote: string;
  featuresTitle: string;
  /** Features with a screen come first, one row each, the screen on alternating sides; the rest follow as a plain list. */
  features: { title: string; text: string; shot?: Shot; demo?: Demo }[];
  stepsTitle: string;
  steps: { title: string; text: string }[];
  platformsTitle: string;
  platforms: string[];
  /** For the structured data (src/seo/structured-data.ts): keep operatingSystem in step with `platforms` above. */
  schema: { type: 'WebApplication' | 'SoftwareApplication'; category: string; operatingSystem: string };
  linksTitle: string;
  links: { label: string; href: string; primary?: boolean }[];
}

const UNIBOOKS_DESKTOP = { src: shotUrl('unibooks-desktop'), width: 1280, height: 472, frame: 'browser' as const, address: 'unibooks.app' };
// schema.org application types and categories (https://schema.org/SoftwareApplication); operatingSystem as in `platforms`.
const UNIBOOKS_SCHEMA = { type: 'WebApplication' as const, category: 'ShoppingApplication', operatingSystem: 'Web' };
// UniCou's iOS and Android apps are not in the App Store or Google Play yet (checked 2026-12-20): list them here once they are.
const UNICOU_SCHEMA = { type: 'WebApplication' as const, category: 'EducationalApplication', operatingSystem: 'Web' };
const phone = (name: string, alt: string): Shot => ({ src: shotUrl(`unicou-${name}`), width: 585, height: 1266, alt, frame: 'phone' });
// Only ever small, over the corner of the screen beside the title: 390 px wide is sharp there, and light as it loads at once.
const hotspotPhone = (alt: string): Shot => ({ src: shotUrl('unicou-hotspot-question'), width: 390, height: 844, alt, frame: 'phone' });
const unicouWeb = (name: string, alt: string): Shot => ({ src: shotUrl(`unicou-${name}`), width: 1280, height: 800, alt, frame: 'browser', address: 'unicou.app' });
// One live question from start to answer, in the guide's screens: the teacher's console (0 of 31 answered), the question on
// a phone, B picked, sent, then the console with 26 answers and the answer revealed beside the phone's revealed view.
// Taps: B at (13%, 43.5%) and Send at (50%, 64%) of the phone; Reveal answer at (22.6%, 48.8%) of the console.
const LIVE_FRAMES: Demo['frames'] = [
  { web: 'live-console', phone: 'live-question', step: 0, ms: 2800 },
  { web: 'live-console', phone: 'live-selected', step: 1, ms: 1600, tap: { on: 'phone', x: 13, y: 43.5 } },
  { web: 'live-console', phone: 'live', step: 1, ms: 2000, tap: { on: 'phone', x: 50, y: 64 } },
  { web: 'live-console-revealed', phone: 'results', step: 2, ms: 4200, tap: { on: 'web', x: 22.6, y: 48.8 } },
];
const UNIBOOKS_SEARCH = { src: shotUrl('unibooks-search'), width: 1328, height: 730, frame: 'plain' as const };
const UNIBOOKS_ALERT = { src: shotUrl('unibooks-alert'), width: 800, height: 572, frame: 'plain' as const, narrow: true };

export const productPages: Record<Lang, Record<'unibooks' | 'unicou', ProductPage>> = {
  'zh-TW': {
    unibooks: {
      slug: 'unibooks',
      name: 'UniBooks',
      icon: '/products/unibooks.svg',
      iconDark: '/products/unibooks-dark.svg',
      title: 'UniBooks｜台灣大專院校的二手教科書平台 | CycleUni',
      description: 'UniBooks 是台灣大專院校的二手教科書搜尋與媒合平台：以 ISBN、書名或課程找書，同一本書的賣家集中比較，與同校同學校園面交。',
      headline: '找到這學期的課本，把上學期的書交給下一位同學。',
      lead: 'UniBooks 是台灣大專院校的二手教科書搜尋與媒合平台。以 ISBN、書名或課程名稱找書，同一本書的所有賣家集中在同一頁比較書況與價格，再透過站內訊息與同校同學約好校園面交。平台只做資訊媒合，不經手買賣款項。',
      audienceTitle: '給誰用',
      audience: '台灣大專院校的學生：想用合理的價格買到指定教科書，或想把用完的書賣給需要的同學。瀏覽書籍不需要登入；刊登、下單與聊天需要先驗證 .edu.tw 校園信箱。',
      shot: { ...UNIBOOKS_DESKTOP, alt: 'UniBooks 首頁：輸入書名、ISBN、課程或教授搜尋二手書' },
      heroShot: { ...UNIBOOKS_DESKTOP, alt: 'UniBooks 首頁：輸入書名、ISBN、課程或教授搜尋二手書' },
      rowShot: { ...UNIBOOKS_ALERT, alt: 'UniBooks 首頁的「找不到你要的課本？」區塊，按「搜尋並登記」登記求書' },
      shotsNote: '畫面取自 unibooks.app 首頁。',
      featuresTitle: '功能',
      features: [
        { title: 'ISBN 搜尋', text: '以 ISBN、書名、課程名找到需要的教科書，同一本書的賣家整合在一頁，一次比較價格與書況。', shot: { ...UNIBOOKS_SEARCH, alt: 'UniBooks 首頁的搜尋框：輸入書名、ISBN、課程或教授，下方是熱門搜尋' } },
        { title: '到貨通知', text: '想買的書還沒有人刊登，就登記求書；有人上架就會寄 Email 通知你，書目頁也會顯示有多少人在等。', shot: { ...UNIBOOKS_ALERT, alt: 'UniBooks 首頁的「找不到你要的課本？」區塊，按「搜尋並登記」登記求書' } },
        { title: '刊登賣書', text: '輸入 ISBN 或書名，或掃描書背條碼，書籍資訊會自動帶入；選好書況、照片與售價就能上架，也可以 0 元贈出。' },
        { title: '校內面交不收費', text: '同校同學直接約時間地點面交，不向買賣雙方抽成，也不收上架費，時間地點用站內訊息約好。' },
        { title: '書況分級', text: '賣家上架時從四級書況中選擇，並可上傳實際照片，減少拿到書才發現不一樣的落差。' },
        { title: '學生驗證', text: '交易前以 .edu.tw 校園信箱確認在學身分，並定期重新驗證。' },
        { title: '雙向評價', text: '交易完成後，買賣雙方可以互相給 1 到 5 顆星與評論；約好卻沒出現，也可以回報。' },
        { title: '檢舉與申訴', text: '遇到有問題的刊登或對話可以檢舉，由我們審核，進度在「檢舉紀錄」查看。' },
      ],
      stepsTitle: '怎麼用',
      steps: [
        { title: '搜尋', text: '以 ISBN、書名、課程或教授姓名找書' },
        { title: '比價', text: '同一本書的賣家都在同一頁' },
        { title: '到貨通知', text: '沒人刊登時按「登記求書」' },
        { title: '聯繫', text: '用站內訊息和賣家約定' },
        { title: '面交', text: '約好時間地點，在校園裡交書' },
        { title: '確認成交', text: '核對書況後在 UniBooks 確認' },
      ],
      platformsTitle: '平台',
      platforms: ['網頁版 unibooks.app，也可以加到手機主畫面'],
      schema: UNIBOOKS_SCHEMA,
      linksTitle: '開始使用',
      links: [
        { label: '前往 UniBooks', href: 'https://unibooks.app/', primary: true },
        { label: '新手上路', href: 'https://unibooks.app/about/guide/getting-started' },
        { label: '常見問題', href: 'https://unibooks.app/about/faq' },
        { label: 'GitHub', href: 'https://github.com/CycleUni/UniBooks' },
      ],
    },
    unicou: {
      slug: 'unicou',
      name: 'UniCou',
      icon: '/products/unicou.svg',
      iconDark: '/products/unicou-dark.svg',
      title: 'UniCou｜大專院校的課堂即時互動平台 | CycleUni',
      description: 'UniCou 是大專院校的課堂即時互動平台：點名簽到、即時作答、考試與作業、成績匯出在同一門課裡完成，目前提供網頁版，iOS 與 Android App 準備上架中。',
      headline: '一堂課需要的點名、提問與作答，都在同一個地方。',
      lead: 'UniCou 是給大專院校課堂使用的互動教學平台。教師開課、匯入名單後，每一堂課的點名與作答紀錄都累積在同一門課裡，期末一次匯出；學生打開 UniCou，看到的就是今天這堂課現在要做的事。',
      audienceTitle: '給誰用',
      audience: '大專院校的教師、助教與學生。教師匯入名單時，學生用名單上的 Email 登入就會自動進入課程。',
      shot: unicouWeb('hotspot-console', 'UniCou 網頁版的教師主控台：老師出了一題在圖上點位置的題目，31 人中已有 25 人作答，每個點是一位學生的答案'),
      shotPhone: hotspotPhone('UniCou 手機畫面的同一題：學生在圖上點好位置，準備送出'),
      rowShot: unicouWeb('live-console-revealed', 'UniCou 網頁版的教師主控台：即時題目的票數、正確答案與作答名單'),
      rowPhone: phone('live', 'UniCou 手機畫面的即時題目：學生作答單選題後顯示已作答'),
      heroShot: unicouWeb('projector', 'UniCou 投影模式：全螢幕顯示題目、已作答人數與各選項票數'),
      shotsNote: '畫面取自 UniCou 使用說明，課程與人名都是範例資料。',
      featuresTitle: '功能',
      features: [
        { title: '點名簽到', text: '學生按「簽到」就完成點名，準時與遲到依伺服器時間判定；需要時開啟 GPS 點名，疑似場外由教師確認。', shot: phone('checkin', 'UniCou 手機畫面：簽到完成，蓋上「準時」章並顯示簽到時間') },
        {
          title: '課堂即時作答',
          text: '教師開放題目，學生手機立刻出現。單選、多選、問答與快問快答，票數圖表即時更新。',
          demo: {
            label: 'UniCou 即時題目的過程：老師在網頁版開放題目，學生在手機上選好答案送出，票數更新後老師公布正確答案。',
            pause: '暫停',
            play: '播放',
            steps: ['老師開放題目，學生手機立刻出現', '學生選好答案，按下送出', '票數即時更新，老師公布正確答案'],
            frames: LIVE_FRAMES,
          },
        },
        { title: '投影模式', text: '結果頁一鍵全螢幕，字級放大，教室後排也看得清楚。記名或匿名由每一題決定。', shot: unicouWeb('projector', 'UniCou 投影模式：全螢幕顯示題目、已作答人數與各選項票數，正確答案標示出來') },
        { title: '考試與作業', text: '計分考卷、逐題配分、自動批改，也能逐題或逐生人工批改；教師公布後學生才看得到得分與詳解。', shot: phone('exam-result', 'UniCou 手機畫面：學生看到考卷得分，自動批改與人工批改分開列出，每題附上作答結果') },
        { title: '成績統計與匯出', text: '出缺席、作答結果與成績總表匯出成 CSV 或 Excel，名單順序與修課名單一致。', shot: unicouWeb('stats', 'UniCou 網頁版的考試統計：平均、中位數、最高與最低分、成績分布與各題得分') },
        { title: '課表與好友', text: '加入的課程自動排進週課表，加好友後可以依隱私設定互看課表。', shot: phone('timetable', 'UniCou 手機畫面的週課表') },
        { title: '題庫與匯入', text: '單選、多選、問答、圖片、熱點、數值與排序七種題型，依章節整理；也能從 Excel、CSV 或 QTI 題庫匯入。' },
        { title: '共同教師與助教', text: '用 Email 加入共同教師與助教。助教可以管理名單、點名、出題、開放作答、批改與匯出。' },
        { title: '公告、討論與提問牆', text: '公告可以附上 PDF 或圖片，全班在討論主題下留言；上課時打開提問牆，學生匿名提問、互相按讚。' },
        { title: '同儕互評', text: '報告時開放組間或組內互評，學生在手機上依評分項目給分、寫評語，結果只有教師與助教看得到，可以計入成績。' },
      ],
      stepsTitle: '一堂課怎麼進行',
      steps: [
        { title: '開課', text: '建立課程，匯入名單或發出加課碼' },
        { title: '點名', text: '開放簽到，需要時加上 GPS' },
        { title: '出題', text: '開放準備好的題目，或直接快問快答' },
        { title: '作答', text: '學生手機即時收到題目並送出' },
        { title: '檢討', text: '公布正確答案，投影全班回答' },
        { title: '匯出', text: '課後匯出出缺席、作答與成績' },
      ],
      platformsTitle: '平台',
      platforms: ['網頁版 unicou.app', 'iOS 與 Android App 準備上架中'],
      schema: UNICOU_SCHEMA,
      linksTitle: '開始使用',
      links: [
        { label: '前往 UniCou', href: 'https://unicou.app/', primary: true },
        { label: '試用示範版', href: 'https://unicou.app/demo/?lang=zh' },
        { label: '新手上路', href: 'https://unicou.app/about/guide/getting-started' },
        { label: '教師指南', href: 'https://unicou.app/about/guide/teachers' },
        { label: '常見問題', href: 'https://unicou.app/about/faq' },
        { label: 'GitHub', href: 'https://github.com/CycleUni/UniCou' },
      ],
    },
  },
  en: {
    unibooks: {
      slug: 'unibooks',
      name: 'UniBooks',
      icon: '/products/unibooks.svg',
      iconDark: '/products/unibooks-dark.svg',
      title: 'UniBooks | Second-hand textbooks for university students in Taiwan | CycleUni',
      description: 'UniBooks is a second-hand textbook search and matching platform for university students in Taiwan: find a book by ISBN, title or course, compare every seller on one page and meet on campus.',
      headline: 'Find this term’s textbooks, and pass last term’s to the next student.',
      lead: 'UniBooks is a second-hand textbook search and matching platform for universities in Taiwan. Find a book by ISBN, title or course name, compare condition and price from every seller on one page, then arrange a meet-up on campus through in-app messages. UniBooks only matches buyers and sellers and never handles payment.',
      audienceTitle: 'Who it’s for',
      audience: 'University students in Taiwan who want their required textbooks at a fair price, or want to sell the ones they have finished with. Browsing needs no account; listing, ordering and chatting need a verified .edu.tw school email.',
      shot: { ...UNIBOOKS_DESKTOP, alt: 'The UniBooks home page: search second-hand books by title, ISBN, course or teacher' },
      heroShot: { ...UNIBOOKS_DESKTOP, alt: 'The UniBooks home page: search second-hand books by title, ISBN, course or teacher' },
      rowShot: { ...UNIBOOKS_ALERT, alt: 'The “Can’t find your textbook?” box on the UniBooks home page, where you register a request' },
      shotsNote: 'Screens from the unibooks.app home page, in Chinese.',
      featuresTitle: 'Features',
      features: [
        { title: 'ISBN search', text: 'Find a textbook by ISBN, title or course. Every seller of the same book is on one page, so you compare price and condition at once.', shot: { ...UNIBOOKS_SEARCH, alt: 'The search box on the UniBooks home page: title, ISBN, course or teacher, with popular searches below' } },
        { title: 'Restock alerts', text: 'If nobody has listed the book yet, request it. You get an email when someone does, and the book page shows how many people are waiting.', shot: { ...UNIBOOKS_ALERT, alt: 'The “Can’t find your textbook?” box on the UniBooks home page, where you register a request' } },
        { title: 'Listing a book', text: 'Enter the ISBN or title, or scan the barcode, and the book’s details are filled in. Pick the condition, add photos, set a price and it’s listed. You can also give a book away.' },
        { title: 'No fees for meet-ups', text: 'Meet a classmate on campus. No commission for buyers or sellers and no listing fee, and you arrange the time and place in the app’s messages.' },
        { title: 'Graded condition', text: 'Sellers pick one of four condition grades and can add real photos, so there are fewer surprises when you collect the book.' },
        { title: 'Student verification', text: 'Before trading, a .edu.tw school email confirms that you are a current student, and it is checked again from time to time.' },
        { title: 'Reviews both ways', text: 'After a completed trade, buyer and seller can give each other 1 to 5 stars and a comment, and a no-show can be reported.' },
        { title: 'Reports and appeals', text: 'Report a problem listing or conversation. We review it, and you can follow it under “My reports”.' },
      ],
      stepsTitle: 'How it works',
      steps: [
        { title: 'Search', text: 'By ISBN, title, course or teacher' },
        { title: 'Compare', text: 'Every seller of a book on one page' },
        { title: 'Get alerts', text: 'Tap “Request this book” when nobody has it' },
        { title: 'Message', text: 'Arrange things with the seller in the app' },
        { title: 'Meet', text: 'Hand the book over on campus' },
        { title: 'Confirm', text: 'Check the book, then confirm in UniBooks' },
      ],
      platformsTitle: 'Platforms',
      platforms: ['On the web at unibooks.app, and you can add it to your phone’s home screen'],
      schema: UNIBOOKS_SCHEMA,
      linksTitle: 'Get started',
      links: [
        { label: 'Go to UniBooks', href: 'https://unibooks.app/', primary: true },
        { label: 'Getting started', href: 'https://unibooks.app/about/en/guide/getting-started' },
        { label: 'FAQ', href: 'https://unibooks.app/about/en/faq' },
        { label: 'GitHub', href: 'https://github.com/CycleUni/UniBooks' },
      ],
    },
    unicou: {
      slug: 'unicou',
      name: 'UniCou',
      icon: '/products/unicou.svg',
      iconDark: '/products/unicou-dark.svg',
      title: 'UniCou | Live class interaction for universities | CycleUni',
      description: 'UniCou is a live class interaction platform for universities: attendance, live questions, exams, homework and grade export in one course. It runs on the web today, with iOS and Android apps on the way.',
      headline: 'Attendance, questions and answers for a class, all in one place.',
      lead: 'UniCou is an interactive teaching platform for university classes. Once a teacher creates a course and imports the class list, every class adds its attendance and answers to the same course, ready to export at the end of term. Students open UniCou and see what today’s class needs from them right now.',
      audienceTitle: 'Who it’s for',
      audience: 'University teachers, teaching assistants and students. When a teacher imports the class list, students who sign in with the email on the list join the course automatically.',
      shot: unicouWeb('hotspot-console', 'UniCou on the web, the teacher’s console: a question answered by tapping a place on a picture, with 25 of 31 students in and a dot for each answer'),
      shotPhone: hotspotPhone('UniCou on a phone, the same question: a student has tapped a place on the picture and is ready to send it'),
      rowShot: unicouWeb('live-console-revealed', 'UniCou on the web, the teacher’s console: a live question’s votes, the right answer and who has answered'),
      rowPhone: phone('live', 'UniCou on a phone, a live question: a student has answered a multiple-choice question'),
      heroShot: unicouWeb('projector', 'UniCou projector mode: the question full screen with how many have answered and the votes for each option'),
      shotsNote: 'Screens from the UniCou user guide, with a sample course and sample names, in Chinese.',
      featuresTitle: 'Features',
      features: [
        { title: 'Attendance', text: 'Students tap “Check in” and they are marked. On time or late goes by the server clock; turn on GPS when needed, and the teacher confirms anyone who looks off-site.', shot: phone('checkin', 'UniCou on a phone: check-in done, stamped on time with the check-in time') },
        {
          title: 'Live questions',
          text: 'The teacher opens a question and it appears on students’ phones at once. Single and multiple choice, open answers and quick polls, with vote charts updating live.',
          demo: {
            label: 'A live question in UniCou: the teacher opens it on the web, a student picks an answer on their phone and sends it, and once the votes are in the teacher reveals the answer.',
            pause: 'Pause',
            play: 'Play',
            steps: ['The teacher opens a question and it appears on phones', 'A student picks an answer and sends it', 'The votes update live and the teacher reveals the answer'],
            frames: LIVE_FRAMES,
          },
        },
        { title: 'Projector mode', text: 'Results go full screen with large type, readable from the back row. Each question is named or anonymous.', shot: unicouWeb('projector', 'UniCou projector mode: the question full screen with how many have answered and the votes for each option, the right answer marked') },
        { title: 'Exams and homework', text: 'Scored papers with marks per question, automatic marking, and marking by hand per question or per student. Students see scores only once the teacher releases them.', shot: phone('exam-result', 'UniCou on a phone: a student’s exam score, with automatic and hand marking shown apart and the result for each question') },
        { title: 'Grades and exports', text: 'Attendance, answers and the grade sheet export to CSV or Excel, in the same order as your class list.', shot: unicouWeb('stats', 'UniCou on the web, exam statistics: mean, median, highest and lowest score, the score spread and each question’s average') },
        { title: 'Timetable and friends', text: 'Courses you join go into your weekly timetable, and friends can see each other’s timetables as their privacy settings allow.', shot: phone('timetable', 'UniCou on a phone, the weekly timetable') },
        { title: 'Question bank', text: 'Seven question types: single and multiple choice, open answer, image, hotspot, numeric and ordering, organised by chapter. You can also import from Excel, CSV or QTI.' },
        { title: 'Co-teachers and assistants', text: 'Add co-teachers and teaching assistants by email. Assistants can manage the class list, attendance and questions, open them for responses, mark and export.' },
        { title: 'Announcements, discussions and a question wall', text: 'Announcements can carry PDFs or pictures, and the class replies under discussion topics. In class, open the question wall and students ask anonymously and like each other’s questions.' },
        { title: 'Peer review', text: 'During presentations, open reviews between groups or within a group. Students score each criterion and comment on their phones; only the teacher and assistants see the results, which can count towards grades.' },
      ],
      stepsTitle: 'How a class runs',
      steps: [
        { title: 'Set up', text: 'Create the course and import the list, or share a join code' },
        { title: 'Check in', text: 'Open attendance, with GPS when needed' },
        { title: 'Ask', text: 'Open a prepared question, or start a quick poll' },
        { title: 'Answer', text: 'Questions reach students’ phones at once' },
        { title: 'Review', text: 'Show the answer and project the class’s responses' },
        { title: 'Export', text: 'Attendance, answers and grades after class' },
      ],
      platformsTitle: 'Platforms',
      platforms: ['The web at unicou.app', 'iOS and Android apps on the way'],
      schema: UNICOU_SCHEMA,
      linksTitle: 'Get started',
      links: [
        { label: 'Go to UniCou', href: 'https://unicou.app/', primary: true },
        { label: 'Try the demo', href: 'https://unicou.app/demo/?lang=en' },
        { label: 'Getting started', href: 'https://unicou.app/about/en/guide/getting-started' },
        { label: 'For teachers', href: 'https://unicou.app/about/en/guide/teachers' },
        { label: 'FAQ', href: 'https://unicou.app/about/en/faq' },
        { label: 'GitHub', href: 'https://github.com/CycleUni/UniCou' },
      ],
    },
  },
};
