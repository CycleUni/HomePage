// Markdown versions of a built site, for AI agents: next to every page.html a page.md with the same words, and an llms.txt
// per language that lists them (https://llmstxt.org). Made from the built HTML, so the Markdown always says what the page says.
//
// The same file is in four repositories, HomePage (scripts/), UniCou-About, UniBooks-About and About (docs/.vitepress/): change
// one, copy it to the others. What differs per site is in the call to buildAgentMarkdown. No dependencies.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

// ---- HTML to a tree. Only for HTML our own builds write: every element that needs one has its closing tag.
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (text) => text.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (all, hex, dec, name) => {
  if (hex || dec) return String.fromCodePoint(hex ? parseInt(hex, 16) : Number(dec));
  if (name in ENTITIES) return ENTITIES[name];
  throw new Error(`unknown entity ${all}`);
});

export function parse(html) {
  const root = { tag: '#root', attrs: {}, children: [] };
  const open = [root];
  const token = /<!--[\s\S]*?-->|<!doctype[^>]*>|<(script|style)\b[^>]*>[\s\S]*?<\/\1>|<\/([\w-]+)\s*>|<([\w-]+)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?)*)\s*(\/?)>|[^<]+|</gi;
  for (const [text, raw, close, name, attrText, selfClosing] of html.matchAll(token)) {
    const parent = open[open.length - 1];
    if (raw || /^<!/.test(text)) continue;
    if (close) {
      if (parent.tag !== close.toLowerCase()) throw new Error(`</${close}> closes <${parent.tag}>`);
      open.pop();
    } else if (name) {
      const attrs = {};
      for (const m of attrText.matchAll(/([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|(\S+)))?/g)) attrs[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? '');
      const node = { tag: name.toLowerCase(), attrs, classes: (attrs.class ?? '').split(/\s+/), children: [] };
      parent.children.push(node);
      if (!VOID.has(node.tag) && !selfClosing) open.push(node);
    } else parent.children.push({ text: decode(text) });
  }
  if (open.length > 1) throw new Error(`<${open[open.length - 1].tag}> is never closed`);
  return root;
}

const has = (node, ...names) => names.some((name) => node.classes?.includes(name));
const find = (node, test) => {
  if (node.tag && test(node)) return node;
  for (const child of node.children ?? []) {
    const hit = find(child, test);
    if (hit) return hit;
  }
};

// ---- The tree to Markdown.
const BLOCK = new Set(['address', 'article', 'aside', 'blockquote', 'dd', 'details', 'div', 'dl', 'dt', 'figcaption', 'figure', 'footer', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hr', 'li', 'main', 'nav', 'ol', 'p', 'pre', 'section', 'summary', 'table', 'ul']);
const isBlock = (node) => Boolean(node.tag) && (BLOCK.has(node.tag) || node.children.some(isBlock));
const HEADING = /^h[1-6]$/;
/** Decoration, controls and the site's own navigation: nothing a reader of the text misses. */
const skipped = (node) => node.attrs?.['aria-hidden'] === 'true' || 'hidden' in (node.attrs ?? {}) || node.tag === 'svg' || node.tag === 'hr'
  || has(node, 'crumbs', 'eyebrow', 'product-id', 'header-anchor', 'copy', 'copy-status', 'link-text', 'avatar', 'icon') || (has(node, 'image') && node.tag === 'div');
const ALERT = { tip: 'TIP', info: 'NOTE', warning: 'WARNING', danger: 'CAUTION' };
const indent = (text, pad) => text.replace(/\n(?!\n|$)/g, `\n${pad}`);
const quote = (text) => text.split('\n').map((line) => (line ? `> ${line}` : '>')).join('\n');
const textOf = (node) => node.text ?? node.children.map(textOf).join('');

export function toMarkdown(root, { link, colon = ': ' }) {
  const inlineAll = (nodes) => {
    let out = '';
    let before; // the element just written, while nothing stands between it and the next one
    for (const node of nodes) {
      if (node.tag && skipped(node)) continue;
      const text = inline(node);
      if (!text) continue;
      // Neighbours that only the stylesheet sets apart.
      if (before && node.tag) {
        if (before.tag === 'a' && node.tag === 'a') out = `${out.trimEnd()} · `;
        else if ((before.tag === 'strong' && node.tag === 'span') || has(before, 'links-label', 'name')) out += /[。.]$/.test(out) ? ' ' : colon;
        else if (before.tag === 'a' || (before.tag === 'strong' && node.tag === 'code') || (before.tag === 'code' && node.tag === 'span')) out += ' ';
      }
      out += text;
      before = node.tag ? node : undefined;
    }
    return out;
  };
  const inline = (node) => {
    if (node.text !== undefined) return node.text.replace(/\s+/g, ' ').replace(/[*`\\]|<(?=[a-z/!])/gi, '\\$&');
    if (skipped(node)) return '';
    const inner = () => inlineAll(node.children);
    const wrap = (mark) => inner().replace(/^(\s*)([\s\S]*?)(\s*)$/, (_, a, text, b) => (text ? a + mark + text + mark + b : a + b));
    switch (node.tag) {
      case 'br': return '\n';
      case 'strong': case 'b': return wrap('**');
      case 'em': case 'i': return wrap('*');
      case 'del': case 's': return wrap('~~');
      case 'img': return node.attrs.alt ? `![${node.attrs.alt.replace(/[[\]]/g, '\\$&')}](${link(node.attrs.src)})` : '';
      case 'code': {
        const code = textOf(node);
        return code.includes('`') ? `\`\` ${code} \`\`` : `\`${code}\``;
      }
      case 'a': case 'button': {
        // A button that opens an address says which in data-href (TryDemo.vue).
        const href = node.tag === 'a' ? node.attrs.href : node.attrs['data-href'];
        const text = inner().trim() || node.attrs['aria-label'] || '';
        if (!href || !text) return text;
        const to = link(href);
        return to === text || to === `mailto:${text}` ? text : `[${text}](${to})`;
      }
      default: return inner();
    }
  };
  const paragraph = (nodes) => inlineAll(nodes).replace(/ *\n */g, '\n').trim().replace(/^(#{1,6} |[-+>] |\d+(?=[.)] ))/gm, (m) => (/^\d/.test(m) ? `${m}\\` : `\\${m}`));
  const cell = (node) => blocks(node.children).join('<br>').replace(/\n+/g, '<br>').replace(/\|/g, '\\|');

  /** A list whose items have headings of their own is a row of small sections. */
  const list = (node) => {
    const items = node.children.filter((child) => child.tag && !skipped(child));
    if (items.some((item) => find(item, (n) => HEADING.test(n.tag)))) return items.flatMap(section);
    const lines = items.map((item, i) => {
      const mark = node.tag === 'ol' ? `${Number(node.attrs.start ?? 1) + i}. ` : '- ';
      const parts = has(item, 'asset') ? [blocks(item.children).join(colon)] : blocks(item.children);
      const tight = parts.every((part, j) => j === 0 || /^(- |\d+\. )/.test(part));
      return mark + indent(parts.join(tight ? '\n' : '\n\n'), ' '.repeat(mark.length));
    });
    return [lines.join('\n')];
  };
  /** Heading first, also where the page puts a date or a picture above it. */
  const section = (node) => {
    const parts = blocks(node.children);
    const at = parts.findIndex((part) => /^#{1,6} /.test(part));
    return at > 0 ? [parts[at], ...parts.slice(0, at), ...parts.slice(at + 1)] : parts;
  };
  const block = (node) => {
    if (skipped(node)) return [];
    if (HEADING.test(node.tag)) {
      // A team member's name is an <h1> inside the page (VitePress).
      const level = has(node, 'name') ? 2 : Number(node.tag[1]);
      const text = paragraph(node.children).replace(/\n/g, ' ');
      return text ? [`${'#'.repeat(level)} ${text}`] : [];
    }
    if (node.tag === 'ul' || node.tag === 'ol') return list(node);
    if (node.tag === 'pre') {
      const code = textOf(node).replace(/\n$/, '');
      const fence = '`'.repeat(Math.max(3, ...[...code.matchAll(/`+/g)].map((m) => m[0].length + 1)));
      return [`${fence}${node.lang ?? ''}\n${code}\n${fence}`];
    }
    if (node.tag === 'table') {
      const rows = [];
      const walk = (n) => (n.tag === 'tr' ? rows.push(n.children.filter((c) => c.tag).map(cell)) : n.children?.forEach(walk));
      walk(node);
      const [head, ...body] = rows.map((row) => `| ${row.join(' | ')} |`);
      return [[head, `|${' --- |'.repeat(rows[0].length)}`, ...body].join('\n')];
    }
    if (node.tag === 'dl') {
      const lines = [];
      const walk = (n) => {
        if (n.tag === 'dt') lines.push(`- **${paragraph(n.children)}**`);
        else if (n.tag === 'dd') lines[lines.length - 1] += colon + blocks(n.children).join(' ');
        else n.children?.forEach(walk);
      };
      walk(node);
      return [lines.join('\n')];
    }
    if (node.tag === 'blockquote') return [quote(blocks(node.children).join('\n\n'))];
    if (node.tag === 'summary') return [`**${paragraph(node.children)}**`];
    if (has(node, 'custom-block')) {
      const parts = blocks(node.children.filter((child) => !has(child, 'custom-block-title')));
      const title = node.children.find((child) => has(child, 'custom-block-title') && !has(child, 'custom-block-title-default'));
      if (title) parts.unshift(`**${paragraph(title.children)}**`);
      const kind = Object.keys(ALERT).find((name) => has(node, name));
      return [`${kind ? `> [!${ALERT[kind]}]\n` : ''}${quote(parts.join('\n\n'))}`];
    }
    if (node.tag === 'figcaption' && !node.children.some(isBlock)) return [`*${paragraph(node.children)}*`];
    // A row of buttons, each in a box of its own.
    if (has(node, 'actions')) {
      const links = [];
      const walk = (n) => (n.tag === 'a' ? links.push(n) : n.children?.forEach(walk));
      walk(node);
      return [paragraph(links)];
    }
    const lang = node.classes?.find((name) => name.startsWith('language-'))?.slice(9);
    if (lang !== undefined) return node.children.filter((child) => child.tag === 'pre').flatMap((pre) => block({ ...pre, lang }));
    const parts = node.attrs.role === 'img' && node.attrs['aria-label'] ? [node.attrs['aria-label']] : blocks(node.children);
    // A whole card that is one link: the link goes on its heading.
    if (node.attrs.href && parts.length) {
      const to = link(node.attrs.href);
      const at = Math.max(0, parts.findIndex((part) => /^#{1,6} /.test(part)));
      const [, mark, text] = parts[at].match(/^(#{1,6} )?([\s\S]*)$/);
      return parts.map((part, i) => (i === at ? `${mark ?? ''}[${text}](${to})` : part));
    }
    return parts;
  };
  /** The blocks of a mixed row of nodes; what stands loose between two blocks is a paragraph. */
  const blocks = (nodes) => {
    const out = [];
    let loose = [];
    const flush = () => {
      const text = paragraph(loose);
      if (text) out.push(text);
      loose = [];
    };
    for (const node of nodes) {
      if (!isBlock(node)) loose.push(node);
      else {
        flush();
        out.push(...block(node));
      }
    }
    flush();
    return out;
  };
  return blocks([root]);
}

// ---- The files.
const walkFiles = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => (entry.isDirectory() ? walkFiles(join(dir, entry.name)) : [join(dir, entry.name)]));
/** Where a page's words are: <main> of the website, or the text, home page or team page of a VitePress site. */
const content = (tree) => find(tree, (n) => has(n, 'vp-doc') && !has(n, 'VPHomeContent', 'container')) ?? find(tree, (n) => has(n, 'VPHome', 'VPPage'))
  ?? find(tree, (n) => n.tag === 'main');
const plain = (markdown) => markdown.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\*\*|\\(?=[*`<\\])/g, '').replace(/\s+/g, ' ');
/** As many whole sentences as fit in one line of the index, at least one. */
const firstSentences = (text, max) => {
  let out = '';
  for (const sentence of text.match(/[\s\S]*?(?:[。！？]|[.!?](?=\s|$)|$)/g) ?? []) {
    if (out && (out + sentence).length > max) break;
    out += sentence;
  }
  return out.trim().replace(/[：:]$/, '');
};

/**
 * dir: the folder with the built pages; site: the address it is served at, ending in "/".
 * languages: one entry per language, { prefix ('' or 'en/'), lang, title, summary, notes, home, more, groups, descriptions, links }:
 *   groups: [{ title, pages: ['guide/live', …] }], in reading order; a page in no group is listed under `more`;
 *   descriptions: { terms: '…' }, for a page whose own description or opening line says too little;
 *   links: [{ title, items: [{ text, href, note }] }], other sites worth knowing, after the pages.
 */
export function buildAgentMarkdown({ dir, site, languages }) {
  const problems = [];
  const pages = walkFiles(dir).filter((file) => file.endsWith('.html') && !file.endsWith('404.html')).map((file) => {
    const id = relative(dir, file).split(sep).join('/').replace(/\.html$/, '');
    const path = id.replace(/(^|\/)index$/, '$1');
    const language = languages.filter((l) => id.startsWith(l.prefix)).sort((a, b) => b.prefix.length - a.prefix.length)[0];
    return { file, id, url: site + path, md: `${site}${id}.md`, language, name: id.slice(language.prefix.length) };
  });
  const byUrl = new Map(pages.map((page) => [page.url.replace(/\/$/, ''), page]));

  for (const page of pages) {
    const html = readFileSync(page.file, 'utf8');
    const chinese = page.language.lang.startsWith('zh');
    /** Whole addresses; a page of this site by its Markdown. */
    const link = (href) => {
      if (/^(#|mailto:|tel:)/.test(href)) return href;
      const url = new URL(href, page.url);
      const hash = decodeURIComponent(url.hash);
      const target = url.search ? undefined : byUrl.get((url.origin + url.pathname).replace(/\/$/, ''));
      return (target ? target.md + hash : url.href).replace(/\s/g, '%20').replace(/\(/g, '%28').replace(/\)/g, '%29');
    };
    try {
      const tree = parse(html);
      const root = content(tree);
      if (!root) throw new Error('no <main> or VitePress content');
      const parts = toMarkdown(root, { link, colon: chinese ? '：' : ': ' });
      page.title = textOf(find(tree, (n) => n.tag === 'title')).trim();
      const described = find(tree, (n) => n.tag === 'meta' && n.attrs.name === 'description')?.attrs.content;
      page.heading = plain(parts.find((part) => part.startsWith('# '))?.slice(2) ?? '');
      // The website's headlines are sentences; its breadcrumb has the page's name.
      const crumb = find(tree, (n) => has(n, 'crumbs'));
      page.label = crumb ? textOf(find(crumb, (n) => n.attrs['aria-current'] === 'page')) : page.heading;
      page.description = page.language.descriptions?.[page.name] ?? (described && described !== page.language.summary ? described
        : firstSentences(plain(parts.slice(parts.findIndex((part) => part.startsWith('# ')) + 1).find((part) => !/^([#>|*!-]|\d+\. |```)/.test(part) && !part.startsWith('[')) ?? ''), chinese ? 90 : 220));
      page.body = parts.join('\n\n');
      if (!page.heading) problems.push(`${page.id}.md: no heading`);
      if (!page.description) problems.push(`${page.id}.md: no description for llms.txt`);
      const bare = page.body.replace(/(`{3,})[\s\S]*?\1/g, '').replace(/(`+)[^`][\s\S]*?\1/g, '');
      for (const [tag] of bare.matchAll(/(?<!\\)<(?!br>)[a-z/!][^>\n]*>|\{\{/gi)) problems.push(`${page.id}.md: HTML left in the text: ${tag}`);
      for (const [, to] of page.body.matchAll(/\]\((https?:[^)\s]*)\)/g)) {
        const url = new URL(to);
        // Files of this build only: other Workers answer parts of the same domains.
        const local = to.startsWith(site) && /\.(md|webp|png|svg|zip)$/.test(url.pathname);
        const rel = decodeURIComponent((url.origin + url.pathname).slice(site.length));
        if (local && !(existsSync(join(dir, rel)) || pages.some((p) => p.md === url.origin + url.pathname))) problems.push(`${page.id}.md: links to a missing file: ${to}`);
      }
    } catch (error) {
      problems.push(`${page.id}.html: ${error.message}`);
    }
  }
  if (problems.length) throw new Error(`Markdown pages:\n${problems.join('\n')}`);

  for (const page of pages) {
    const other = pages.find((p) => p.name === page.name && p !== page);
    const front = {
      title: JSON.stringify(page.title),
      description: JSON.stringify(page.description),
      url: page.url,
      language: page.language.lang,
      ...(other && { translation: other.md }),
      index: `${site}${page.language.prefix}llms.txt`,
    };
    writeFileSync(join(dir, `${page.id}.md`), `---\n${Object.entries(front).map(([key, value]) => `${key}: ${value}`).join('\n')}\n---\n\n${page.body}\n`);
  }
  for (const l of languages) {
    const mine = pages.filter((page) => page.language === l);
    const groups = [{ title: l.home, pages: ['index'] }, ...l.groups].map((group) => ({ ...group, pages: group.pages.map((name) => mine.find((p) => p.name === name) ?? problems.push(`llms.txt: no page ${l.prefix}${name}`)) }));
    const listed = new Set(groups.flatMap((group) => group.pages));
    const rest = mine.filter((page) => !listed.has(page));
    if (rest.length) groups.push({ title: l.more, pages: rest });
    const line = ({ text, href, note }) => `- [${text}](${href})${note ? `: ${note}` : ''}`;
    const sections = [
      ...groups.map((group) => [group.title, group.pages.map((p) => line({ text: p.name === 'index' ? l.title : p.label, href: p.md, note: p.description }))]),
      ...l.links.map((group) => [group.title, group.items.map(line)]),
    ];
    if (problems.length) throw new Error(problems.join('\n'));
    writeFileSync(join(dir, `${l.prefix}llms.txt`), `# ${l.title}\n\n> ${l.summary}\n\n${l.notes.join('\n\n')}\n\n${sections.map(([title, lines]) => `## ${title}\n\n${lines.join('\n')}`).join('\n\n')}\n`);
  }
  return pages.length;
}
