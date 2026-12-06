const pages = [
  { id: 'home', title: '🏠 Главная и карта связей', file: 'README.md', expandable: false },
  { id: 'foundations', title: '🧱 1. Основы (11)', file: '01-foundations/README.md', expandable: true },
  { id: 'applications', title: '📱 2. Приложения (19)', file: '02-applications/README.md', expandable: true },
  { id: 'security', title: '🔒 3. Безопасность (9)', file: '03-security/README.md', expandable: true },
  { id: 'connections', title: '🔗 Карта связей и стек', file: 'connections.md', expandable: false }
];

const cache = {};
let currentId = 'home';
let openGroups = { foundations: true };

const toggleBtn = document.getElementById('toggle-btn');
toggleBtn.onclick = () => {
  document.body.classList.toggle('menu-closed');
  toggleBtn.textContent = document.body.classList.contains('menu-closed') ? '☰ Открыть меню' : '✕ Скрыть меню';
};

function slugify(text) {
  return text.split('(')[0].trim().toLowerCase().replace(/[^a-z0-9а-яё]+/gi, '-').replace(/^-|-$/g, '');
}

function extractProtocols(md) {
  const items = [];
  const blocks = md.split('### ').slice(1);
  for (const b of blocks) {
    const lines = b.split('\n');
    const rawTitle = lines[0].trim();
    const shortName = rawTitle.split('(')[0].trim();
    const purposeLine = lines.find(l => l.includes('Назначение:')) || '';
    const desc = purposeLine.replace(/.*Назначение:\*\*\s*/, '').split('.')[0].trim();
    items.push({ shortName, fullTitle: rawTitle, desc, anchor: slugify(rawTitle) });
  }
  return items;
}

function resolveQuickLink(text, url) {
  const cleanAnchor = slugify(text);
  let targetPage = null;
  if (url.includes('01-foundations')) targetPage = 'foundations';
  else if (url.includes('02-applications')) targetPage = 'applications';
  else if (url.includes('03-security')) targetPage = 'security';
  else if (url.startsWith('#')) targetPage = currentId;

  if (targetPage) {
    return `<a href="#${targetPage}-${cleanAnchor}" onclick="jumpToProtocol('${targetPage}', '${cleanAnchor}');return false;">${text}</a>`;
  }
  return `<a href="${url}" target="_blank">${text}</a>`;
}

function renderMarkdown(md) {
  const sections = md.split('\n### ');
  const processed = sections.map((sec, idx) => {
    if (idx === 0) return sec;
    const lines = sec.split('\n');
    const title = lines[0].trim();
    const id = slugify(title);
    const body = lines.slice(1).join('\n');
    return `<div class="proto-card" id="card-${id}">\n<h3>${title}</h3>\n${body}\n</div>`;
  }).join('\n');

  let html = processed
    .replace(/```mermaid[\s\(\S\)]*?```/g, '<div class="search-hit"><b>Схема взаимодействия:</b> Клиент → DNS → TCP → TLS → HTTPS → Отрисовка страницы</div>')
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    .replace(/^> (.*$)/gim, '<blockquote>$1</blockquote>')
    .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, url) => resolveQuickLink(text, url));

  const lines = html.split('\n');
  let out = [], inList = false, inTable = false;
  for (let line of lines) {
    if (line.trim().startsWith('|')) {
      if (line.includes(':---')) continue;
      if (!inTable) { out.push('<table>'); inTable = true; }
      const cells = line.split('|').slice(1, -1).map(c => `<td>${c.trim()}</td>`).join('');
      out.push(`<tr>${cells}</tr>`);
    } else {
      if (inTable) { out.push('</table>'); inTable = false; }
      if (line.trim().startsWith('* ')) {
        if (!inList) { out.push('<ul>'); inList = true; }
        out.push(`<li>${line.trim().substring(2)}</li>`);
      } else {
        if (inList) { out.push('</ul>'); inList = false; }
        if (line.trim() === '---') out.push('<hr>');
        else if (line.trim().startsWith('<') || line.trim() === '') out.push(line);
        else out.push(`<p>${line}</p>`);
      }
    }
  }
  if (inList) out.push('</ul>');
  if (inTable) out.push('</table>');
  return out.join('\n');
}

async function ensureCached(id) {
  const page = pages.find(p => p.id === id);
  if (page && !cache[id]) {
    const res = await fetch(page.file + '?v=' + Date.now());
    cache[id] = res.ok ? await res.text() : '';
  }
}

async function renderNav() {
  const nav = document.getElementById('nav-list');
  nav.innerHTML = '';
  for (const p of pages) {
    const group = document.createElement('div');
    group.className = 'nav-group' + (openGroups[p.id] ? ' open' : '');

    const header = document.createElement('div');
    header.className = 'nav-header' + (p.id === currentId ? ' active' : '');
    const arrow = p.expandable ? (openGroups[p.id] ? '▾' : '▸') : '';
    header.innerHTML = `<span>${p.title}</span><span>${arrow}</span>`;
    header.onclick = async () => {
      document.getElementById('search-input').value = '';
      if (p.expandable) openGroups[p.id] = !openGroups[p.id];
      await loadPage(p.id);
    };
    group.appendChild(header);

    if (p.expandable) {
      await ensureCached(p.id);
      const sub = document.createElement('div');
      sub.className = 'nav-sub';
      const protos = extractProtocols(cache[p.id]);
      protos.forEach(pr => {
        const item = document.createElement('div');
        item.className = 'sub-item';
        item.innerHTML = `<div><div class="sub-title">○ ${pr.shortName}</div><div class="sub-desc">${pr.desc}</div></div><div class="sub-arrow">&gt;</div>`;
        item.onclick = async () => {
          document.getElementById('search-input').value = '';
          await jumpToProtocol(p.id, pr.anchor);
        };
        sub.appendChild(item);
      });
      group.appendChild(sub);
    }
    nav.appendChild(group);
  }
}

async function jumpToProtocol(pageId, anchor) {
  openGroups[pageId] = true;
  await loadPage(pageId, anchor);
}

async function loadPage(id, anchor = null) {
  currentId = id;
  await ensureCached(id);
  await renderNav();
  document.getElementById('content').innerHTML = renderMarkdown(cache[id]);
  if (anchor) {
    const el = document.getElementById('card-' + anchor);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('highlight');
      setTimeout(() => el.classList.remove('highlight'), 2000);
    }
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

document.getElementById('search-input').addEventListener('input', async (e) => {
  const q = e.target.value.trim().toLowerCase();
  if (!q) { loadPage(currentId); return; }
  for (const p of pages) await ensureCached(p.id);
  const hits = [];
  pages.forEach(p => {
    cache[p.id].split('### ').slice(1).forEach(sec => {
      if (sec.toLowerCase().includes(q)) {
        const title = sec.split('\n')[0].trim();
        hits.push(`<div class="proto-card"><b>${title}</b> (${p.title})<br><br><a href="#" onclick="document.getElementById('search-input').value='';jumpToProtocol('${p.id}','${slugify(title)}');return false;">Перейти к карточке протокола →</a></div>`);
      }
    });
  });
  document.getElementById('content').innerHTML = hits.length
    ? `<h2>Результаты поиска по запросу «${e.target.value}»:</h2>` + hits.join('')
    : `<h2>По запросу «${e.target.value}» ничего не найдено</h2>`;
});

loadPage('home');
