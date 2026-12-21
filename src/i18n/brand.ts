// The brand assets page (/brand/, /en/brand/) and the zip of the same files (/brand/cycleuni-brand-kit.zip). Every file is a
// copy, unchanged, of a file in one of CycleUni's own repositories; nothing here is drawn for this site:
//   public/brand/kit/cycleuni/  CycleUni/CycleUni-logo (all seven SVGs; colours and type from its README)
//   public/brand/kit/unibooks/  CycleUni/UniBooks client/public/icons/logo-mark.svg, logo-mark-dark.svg, wordmark.svg
//   public/brand/kit/unicou/    CycleUni/UniCou-About docs/public/app-icon.svg, app-icon-dark.svg, mark.svg, mark-dark.svg
// When a source file changes, copy it again. The cropped copies in public/brand/ (header, favicon) are separate and stay as they are.
import type { Lang } from './content';

/** Which ground a preview sits on: the file's own (it has a background), brand off-white or brand navy. */
export type Ground = 'own' | 'light' | 'dark';

export interface BrandFile {
  /** Path under public/, also the path inside the zip after "brand/kit/". */
  file: string;
  ground: Ground;
  /** Preview shape: a wide wordmark or a square icon. */
  shape: 'wide' | 'square';
  label: Record<Lang, string>;
}

export interface BrandGroup {
  id: string;
  title: Record<Lang, string>;
  intro: Record<Lang, string>;
  files: BrandFile[];
}

const kit = '/brand/kit/';

export const brandGroups: BrandGroup[] = [
  {
    id: 'cycleuni',
    title: { 'zh-TW': 'CycleUni 標誌', en: 'CycleUni logo' },
    intro: {
      'zh-TW': '圖示加字樣是主要版本，空間不夠時只用圖示。淺色背景用深藍版，深色背景用米白版。',
      en: 'The icon with the wordmark is the main version; use the icon alone where space is short. Use the navy version on light grounds and the off-white version on dark ones.',
    },
    files: [
      { file: `${kit}cycleuni/cycleuni-wordmark-transparent-light.svg`, ground: 'light', shape: 'wide', label: { 'zh-TW': '圖示＋字樣，無底色，淺色背景用', en: 'Icon and wordmark, no background, for light grounds' } },
      { file: `${kit}cycleuni/cycleuni-wordmark-transparent-dark.svg`, ground: 'dark', shape: 'wide', label: { 'zh-TW': '圖示＋字樣，無底色，深色背景用', en: 'Icon and wordmark, no background, for dark grounds' } },
      { file: `${kit}cycleuni/cycleuni-wordmark-dark.svg`, ground: 'own', shape: 'wide', label: { 'zh-TW': '圖示＋字樣，深藍底', en: 'Icon and wordmark on navy' } },
      { file: `${kit}cycleuni/cycleuni-icon-transparent-light.svg`, ground: 'light', shape: 'square', label: { 'zh-TW': '圖示，無底色，淺色背景用', en: 'Icon, no background, for light grounds' } },
      { file: `${kit}cycleuni/cycleuni-icon-transparent-dark.svg`, ground: 'dark', shape: 'square', label: { 'zh-TW': '圖示，無底色，深色背景用', en: 'Icon, no background, for dark grounds' } },
      { file: `${kit}cycleuni/cycleuni-icon.svg`, ground: 'own', shape: 'square', label: { 'zh-TW': '圖示，米白底', en: 'Icon on off-white' } },
      { file: `${kit}cycleuni/cycleuni-icon-dark.svg`, ground: 'own', shape: 'square', label: { 'zh-TW': '圖示，深藍底', en: 'Icon on navy' } },
    ],
  },
  {
    id: 'unibooks',
    title: { 'zh-TW': 'UniBooks 標誌', en: 'UniBooks logo' },
    intro: {
      'zh-TW': 'UniBooks 網站與 App 使用的完整標誌，另有深色主題版本與網站頁首的字樣。',
      en: 'The full logo the UniBooks site and app use, its dark-theme version, and the wordmark from the site’s header.',
    },
    files: [
      { file: `${kit}unibooks/unibooks-logo-mark.svg`, ground: 'own', shape: 'square', label: { 'zh-TW': '標誌', en: 'Logo' } },
      { file: `${kit}unibooks/unibooks-logo-mark-dark.svg`, ground: 'own', shape: 'square', label: { 'zh-TW': '標誌，深色主題用', en: 'Logo, for dark themes' } },
      { file: `${kit}unibooks/unibooks-wordmark.svg`, ground: 'light', shape: 'wide', label: { 'zh-TW': '字樣，淺色背景用', en: 'Wordmark, for light grounds' } },
    ],
  },
  {
    id: 'unicou',
    title: { 'zh-TW': 'UniCou 標誌', en: 'UniCou logo' },
    intro: {
      'zh-TW': 'UniCou 的 App 圖示，以及不含底板的標誌，各有淺色與深色版本。',
      en: 'The UniCou app icon, and the mark without its tile, each in a light and a dark version.',
    },
    files: [
      { file: `${kit}unicou/unicou-app-icon.svg`, ground: 'own', shape: 'square', label: { 'zh-TW': 'App 圖示', en: 'App icon' } },
      { file: `${kit}unicou/unicou-app-icon-dark.svg`, ground: 'own', shape: 'square', label: { 'zh-TW': 'App 圖示，深色主題用', en: 'App icon, for dark themes' } },
      { file: `${kit}unicou/unicou-mark.svg`, ground: 'light', shape: 'square', label: { 'zh-TW': '標誌，淺色背景用', en: 'Mark, for light grounds' } },
      { file: `${kit}unicou/unicou-mark-dark.svg`, ground: 'dark', shape: 'square', label: { 'zh-TW': '標誌，深色背景用', en: 'Mark, for dark grounds' } },
    ],
  },
];

/** The three brand colours, as CycleUni/CycleUni-logo's README gives them. */
export const brandColours: { id: 'ink' | 'paper' | 'signal'; hex: string; name: Record<Lang, string>; use: Record<Lang, string> }[] = [
  { id: 'ink', hex: '#1C2140', name: { 'zh-TW': '深墨藍', en: 'Ink navy' }, use: { 'zh-TW': '文字、標誌與主要按鈕', en: 'Text, the logo and primary buttons' } },
  { id: 'paper', hex: '#F5F1E8', name: { 'zh-TW': '米白', en: 'Off-white' }, use: { 'zh-TW': '深色背景上的文字與標誌', en: 'Text and the logo on dark grounds' } },
  { id: 'signal', hex: '#E5533C', name: { 'zh-TW': '番茄紅', en: 'Tomato' }, use: { 'zh-TW': '只用在圖形，例如標誌的圓點，不當文字顏色', en: 'Graphics only, such as the dot in the logo; never for text' } },
];

export const ZIP_PATH = '/brand/cycleuni-brand-kit.zip';

interface BrandText {
  title: string;
  description: string;
  back: string;
  eyebrow: string;
  headline: string;
  lead: string;
  zip: string;
  zipNote: string;
  download: string;
  /** Read aloud with each download link: "Download <label>". */
  downloadLabel: (label: string) => string;
  coloursTitle: string;
  coloursIntro: string;
  typeTitle: string;
  typeIntro: string;
  typeWeights: { part: string; weight: string }[];
  typeLicence: string;
  typeLink: string;
  rulesTitle: string;
  rules: string[];
  contactTitle: string;
  contact: string;
  /** README.txt inside the zip. */
  readme: string[];
}

export const brandText: Record<Lang, BrandText> = {
  'zh-TW': {
    title: '品牌素材｜CycleUni 易校網',
    description: 'CycleUni、UniBooks 與 UniCou 的標誌檔案、品牌配色與字型，可以直接下載，供報導、介紹與合作使用。',
    back: '回到首頁',
    eyebrow: 'CycleUni 易校網',
    headline: '品牌素材',
    lead: '報導、介紹或合作時，可以使用這裡的標誌、配色與字型。所有標誌都是 SVG 向量檔，放大縮小都不會模糊。',
    zip: '下載全部（ZIP）',
    zipNote: '壓縮檔包含本頁所有標誌檔案與一份說明。',
    download: '下載 SVG',
    downloadLabel: (label) => `下載 SVG：${label}`,
    coloursTitle: '配色',
    coloursIntro: 'CycleUni 的三個品牌色。其餘顏色都是帶一點藍的中性灰。',
    typeTitle: '字型',
    typeIntro: '字樣使用 Plus Jakarta Sans，已經轉成外框，使用標誌時不需要安裝字型。',
    typeWeights: [
      { part: 'Cycle', weight: 'ExtraBold 800' },
      { part: 'Uni', weight: 'Medium 500' },
    ],
    typeLicence: 'SIL Open Font License 1.1，可以免費商用。中文使用系統內建的字型。',
    typeLink: '在 Google Fonts 查看 Plus Jakarta Sans',
    rulesTitle: '使用原則',
    rules: [
      '請直接使用原始檔案，不要改顏色、拉長壓扁、旋轉或重新排列圖示與字樣。',
      '不要加上陰影、外框、漸層或其他特效。',
      '標誌四周留出足夠的空白，不要和其他圖案或文字擠在一起。',
      '背景太花或對比不夠時，改用有底色的版本。',
      '介紹 UniBooks 或 UniCou 時，請使用該產品自己的標誌。',
    ],
    contactTitle: '需要其他格式',
    contact: '需要 PNG 等其他格式，或不確定能不能這樣使用，請來信 support@cycleuni.com。',
    readme: [
      'CycleUni 品牌素材',
      'https://cycleuni.com/brand/',
      '',
      'cycleuni/  CycleUni 標誌（圖示＋字樣、圖示；無底色的 light 版放在淺色背景，dark 版放在深色背景）',
      'unibooks/  UniBooks 標誌與字樣',
      'unicou/    UniCou App 圖示與標誌',
      '',
      '配色：深墨藍 #1C2140、米白 #F5F1E8、番茄紅 #E5533C（只用在圖形，不當文字顏色）',
      '字型：Plus Jakarta Sans（Cycle 為 ExtraBold 800、Uni 為 Medium 500），SIL Open Font License 1.1。字樣已轉成外框。',
      '',
      '請直接使用原始檔案，不要改顏色、變形或加上特效。其他格式或使用問題：support@cycleuni.com',
    ],
  },
  en: {
    title: 'Brand assets | CycleUni',
    description: 'Logo files, brand colours and type for CycleUni, UniBooks and UniCou, ready to download for press, introductions and partners.',
    back: 'Back to the home page',
    eyebrow: 'CycleUni',
    headline: 'Brand assets',
    lead: 'For press, introductions and partnerships, you can use the logos, colours and type on this page. Every logo is an SVG vector file, so it stays sharp at any size.',
    zip: 'Download everything (ZIP)',
    zipNote: 'The zip has every logo file on this page and a short read-me.',
    download: 'Download SVG',
    downloadLabel: (label) => `Download SVG: ${label}`,
    coloursTitle: 'Colours',
    coloursIntro: 'CycleUni’s three brand colours. Everything else is a neutral grey with a touch of navy.',
    typeTitle: 'Type',
    typeIntro: 'The wordmark is set in Plus Jakarta Sans and converted to outlines, so you don’t need the font to use the logo.',
    typeWeights: [
      { part: 'Cycle', weight: 'ExtraBold 800' },
      { part: 'Uni', weight: 'Medium 500' },
    ],
    typeLicence: 'SIL Open Font License 1.1, free for commercial use. Chinese text uses the system’s own fonts.',
    typeLink: 'Plus Jakarta Sans on Google Fonts',
    rulesTitle: 'Using the logos',
    rules: [
      'Use the files as they are: don’t recolour, stretch, squash or rotate them, or rearrange the icon and the wordmark.',
      'Don’t add shadows, outlines, gradients or other effects.',
      'Leave clear space around the logo, away from other images and text.',
      'On a busy or low-contrast background, use a version with its own background.',
      'When you present UniBooks or UniCou, use that product’s own logo.',
    ],
    contactTitle: 'Need another format?',
    contact: 'For PNG or other formats, or if you’re unsure whether a use is fine, write to support@cycleuni.com.',
    readme: [
      'CycleUni brand assets',
      'https://cycleuni.com/en/brand/',
      '',
      'cycleuni/  CycleUni logo (icon with wordmark, icon alone; the no-background "light" files go on light grounds, "dark" on dark)',
      'unibooks/  UniBooks logo and wordmark',
      'unicou/    UniCou app icon and mark',
      '',
      'Colours: ink navy #1C2140, off-white #F5F1E8, tomato #E5533C (graphics only, never text)',
      'Type: Plus Jakarta Sans ("Cycle" ExtraBold 800, "Uni" Medium 500), SIL Open Font License 1.1. The wordmark is outlined.',
      '',
      'Use the files as they are: no recolouring, distortion or effects. Other formats or questions: support@cycleuni.com',
    ],
  },
};
