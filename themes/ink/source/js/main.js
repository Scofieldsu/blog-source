(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const make = (tag, props = {}, ...kids) => {
    const el = Object.assign(document.createElement(tag), props);
    el.append(...kids);
    return el;
  };

  // 深色 / 浅色。第一次跟随系统，手动切过就记住
  $('#toggle-theme').addEventListener('click', () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    $('meta[name=theme-color]').content = getComputedStyle(document.body).backgroundColor;
    try { localStorage.setItem('theme', next); } catch {}
  });

  // 代码块：标上语言，加复制按钮
  $$('.prose .highlight, .prose > pre').forEach((block) => {
    const box = make('div', { className: 'code-box' });
    block.replaceWith(box);
    const lang = [...block.classList].find((c) => c !== 'highlight' && c !== 'plaintext' && c !== 'plain');
    if (lang) box.append(make('span', { className: 'lang', textContent: lang }));
    const btn = make('button', { type: 'button', className: 'copy', textContent: '复制' });
    box.append(block, btn);
    btn.addEventListener('click', async () => {
      const code = $('td.code pre', block) || block;
      try {
        await navigator.clipboard.writeText(code.innerText.replace(/\n$/, ''));
        btn.textContent = '已复制';
      } catch {
        btn.textContent = '复制失败';
      }
      setTimeout(() => { btn.textContent = '复制'; }, 1600);
    });
  });

  // 目录跟着正文走
  const links = $$('.toc-side .toc-link');
  if (links.length) {
    const heads = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean);
    const mark = () => {
      let i = heads.findIndex((h) => h.getBoundingClientRect().top > 110);
      i = i < 0 ? heads.length - 1 : Math.max(0, i - 1);
      links.forEach((a) => a.classList.toggle('on', heads[i] && decodeURIComponent(a.hash.slice(1)) === heads[i].id));
    };
    addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true });
    mark();
  }

  // 评论：点了才加载
  const more = $('#comments button');
  more?.addEventListener('click', () => {
    const { shortname, url, id } = more.dataset;
    window.disqus_config = function () { this.page.url = url; this.page.identifier = id; };
    document.body.append(make('script', { src: `https://${shortname}.disqus.com/embed.js`, onerror: () => { more.textContent = '评论没有加载出来，可能是访问不了 Disqus'; more.hidden = false; } }));
    more.hidden = true;
  });

  // 搜索：第一次打开时才下载索引
  const box = $('#search');
  const input = $('input', box);
  const list = $('ul', box);
  let index;
  const load = () => (index ??= fetch('/content.json').then((r) => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }).then((d) => d.posts ?? d).catch((e) => { index = undefined; throw e; }));

  const highlight = (text, words) => {
    const at = Math.max(0, Math.min(...words.map((w) => text.toLowerCase().indexOf(w)).filter((i) => i >= 0), text.length) - 24);
    const part = (at ? '…' : '') + text.slice(at, at + 110);
    const out = [];
    let rest = part;
    while (rest) {
      const hits = words.map((w) => [rest.toLowerCase().indexOf(w), w.length]).filter(([i]) => i >= 0).sort((a, b) => a[0] - b[0]);
      if (!hits.length) { out.push(rest); break; }
      const [i, n] = hits[0];
      out.push(rest.slice(0, i), make('mark', { textContent: rest.slice(i, i + n) }));
      rest = rest.slice(i + n);
    }
    return out;
  };

  const run = async () => {
    const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) { list.replaceChildren(); return; }
    let posts;
    try { posts = await load(); } catch {
      list.replaceChildren(make('li', { className: 'none', textContent: '搜索索引没有加载出来，请稍后再试' }));
      return;
    }
    const score = (p) => words.reduce((sum, w) => {
      const inTitle = p.title.toLowerCase().includes(w);
      return sum < 0 || !(inTitle || p.text.toLowerCase().includes(w)) ? -1 : sum + (inTitle ? 5 : 1);
    }, 0);
    const found = posts.map((p) => [score(p), p]).filter(([s]) => s > 0).sort((a, b) => b[0] - a[0]).slice(0, 12);
    list.replaceChildren(...(found.length
      ? found.map(([, p]) => make('li', {}, make('a', { href: `/${p.path}` }, p.title, make('small', {}, ...highlight(p.text, words)))))
      : [make('li', { className: 'none', textContent: '没有找到' })]));
  };

  const open = () => { box.showModal(); input.select(); load().catch(() => {}); };
  $('#open-search').addEventListener('click', open);
  input.addEventListener('input', run);
  $('form', box).addEventListener('submit', (e) => {
    if (e.submitter) return;
    e.preventDefault();
  });
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.isComposing) return;
    e.preventDefault();
    $('a', list)?.click();
  });
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  addEventListener('keydown', (e) => {
    if (e.key === '/' && !box.open && !/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) { e.preventDefault(); open(); }
  });
})();
