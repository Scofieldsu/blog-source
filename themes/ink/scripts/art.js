// 文章封面：一张小 SVG，颜色全部来自 CSS 变量（见 main.css），换主题时跟着变
// --a 主色  --b 次色  --w 浅色面  --k 线条  --r 强调
// 想指定某篇用哪张，在 front-matter 里写 art: 名字；不写就按标题里的关键词选，再不行按分类
const T = (x, y, s, t, c = 'var(--k)', extra = '') => `<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="middle" font-weight="700" ${extra}>${t}</text>`;

const ART = {
  // 发消息发到一半被打断
  interrupt: `
    <path d="M40 112H158M242 112H360" stroke="var(--k)" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" opacity=".45"/>
    <rect x="46" y="76" width="92" height="62" rx="16" fill="var(--a)"/><path d="M64 136l-6 18 24-16z" fill="var(--a)"/>
    <path d="M66 98h52M66 114h34" stroke="var(--w)" stroke-width="6" stroke-linecap="round"/>
    <circle cx="200" cy="112" r="41" fill="var(--w)" stroke="var(--r)" stroke-width="4"/>
    <rect x="185" y="93" width="10" height="38" rx="4" fill="var(--r)"/><rect x="205" y="93" width="10" height="38" rx="4" fill="var(--r)"/>
    <rect x="262" y="76" width="92" height="62" rx="16" fill="none" stroke="var(--a)" stroke-width="3.5" stroke-dasharray="8 7"/>${T(308, 119, 34, '?', 'var(--a)')}`,
  // 看账本，不听它说
  ledger: `
    <rect x="118" y="38" width="164" height="150" rx="12" fill="var(--b)" transform="rotate(-6 200 112)" opacity=".55"/>
    <rect x="118" y="34" width="164" height="154" rx="12" fill="var(--w)" stroke="var(--k)" stroke-opacity=".18"/>
    <rect x="118" y="34" width="164" height="28" rx="12" fill="var(--a)"/><rect x="118" y="50" width="164" height="12" fill="var(--a)"/>
    ${[0, 1, 3].map((i) => `<rect x="152" y="${78 + i * 27}" width="${[78, 96, 0, 66][i]}" height="7" rx="3.5" fill="var(--k)" opacity=".28"/><path d="M132 ${81 + i * 27}l4 5 8-10" fill="none" stroke="var(--a)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
    <rect x="124" y="122" width="152" height="24" rx="7" fill="var(--r)" opacity=".14"/><rect x="152" y="132" width="88" height="7" rx="3.5" fill="var(--r)"/><path d="M133 130l10 10M143 130l-10 10" stroke="var(--r)" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="292" cy="150" r="25" fill="none" stroke="var(--k)" stroke-width="6"/><path d="M310 169l22 22" stroke="var(--k)" stroke-width="9" stroke-linecap="round"/>`,
  // 装和不装，效果差不多，花费差很多
  compare: `
    <path d="M60 182H340" stroke="var(--k)" stroke-width="3" stroke-linecap="round" opacity=".35"/>
    <rect x="84" y="78" width="38" height="104" rx="8" fill="var(--b)"/><rect x="130" y="70" width="38" height="112" rx="8" fill="var(--a)"/>
    ${[0, 1].map((i) => `<ellipse cx="240" cy="${174 - i * 15}" rx="26" ry="9" fill="var(--b)" stroke="var(--w)" stroke-width="2.5"/>`).join('')}
    ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<ellipse cx="304" cy="${174 - i * 15}" rx="26" ry="9" fill="var(--r)" stroke="var(--w)" stroke-width="2.5"/>`).join('')}
    ${T(126, 52, 17, '效果')}${T(272, 52, 17, '花费')}`,
  // 假环境从不拒绝
  fake: `
    ${Array.from({ length: 5 }, (_, r) => Array.from({ length: 3 }, (_, c) => (r === 2 && c < 3) ? '' : `<rect x="${166 + c * 25 + (r % 2 ? 0 : -9)}" y="${36 + r * 30}" width="22" height="26" rx="4" fill="var(--b)"/>`).join('')).join('')}
    <path d="M52 109H330" stroke="var(--a)" stroke-width="4" stroke-dasharray="3 10" stroke-linecap="round"/>
    <path d="M318 95l16 14-16 14" fill="none" stroke="var(--a)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="74" cy="109" r="22" fill="var(--r)"/><path d="M66 101l16 16M82 101l-16 16" stroke="var(--w)" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="282" cy="62" r="21" fill="var(--a)"/><path d="M272 62l7 8 13-15" fill="none" stroke="var(--w)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  // 先给裁判考试
  judge: `
    <path d="M200 48V176M154 184H246" stroke="var(--k)" stroke-width="6" stroke-linecap="round"/><circle cx="200" cy="46" r="9" fill="var(--r)"/>
    <path d="M98 88L302 62" stroke="var(--k)" stroke-width="6" stroke-linecap="round"/>
    <path d="M98 88l-30 52h60zM302 62l-30 52h60z" fill="none" stroke="var(--k)" stroke-width="2.5" opacity=".5"/>
    <path d="M60 140h76a38 26 0 0 1-76 0z" fill="var(--a)"/><path d="M264 114h76a38 26 0 0 1-76 0z" fill="var(--b)"/>
    <rect x="80" y="112" width="36" height="28" rx="6" fill="var(--r)"/><circle cx="302" cy="101" r="12" fill="var(--a)" opacity=".7"/>`,
  // 平台里的一条流水线，每条跑好几遍
  platform: `
    <rect x="54" y="42" width="292" height="140" rx="14" fill="var(--w)" stroke="var(--k)" stroke-opacity=".18"/>
    <circle cx="72" cy="58" r="4.5" fill="var(--r)"/><circle cx="86" cy="58" r="4.5" fill="var(--b)"/><circle cx="100" cy="58" r="4.5" fill="var(--a)"/>
    ${[0, 1, 2].map((r) => `<rect x="74" y="${84 + r * 31}" width="70" height="8" rx="4" fill="var(--k)" opacity=".25"/>` + [0, 1, 2, 3, 4].map((c) => `<rect x="${170 + c * 32}" y="${77 + r * 31}" width="23" height="22" rx="6" fill="${(r === 1 && (c === 1 || c === 4)) ? 'var(--r)' : c % 2 ? 'var(--a)' : 'var(--a)'}" opacity="${(r === 1 && (c === 1 || c === 4)) ? 1 : 0.55 + c * 0.1}"/>`).join('')).join('')}`,
  // 盲盒卡片
  cards: `
    ${[[-16, 'var(--b)', -58], [0, 'var(--a)', 0], [16, 'var(--r)', 58]].map(([a, c, dx]) => `<g transform="translate(${200 + dx} 116) rotate(${a})"><rect x="-41" y="-62" width="82" height="118" rx="12" fill="${c}" stroke="var(--w)" stroke-width="4"/><g fill="var(--w)"><ellipse cy="8" rx="15" ry="12"/><circle cx="-17" cy="-9" r="6.5"/><circle cx="-6" cy="-19" r="6.5"/><circle cx="6" cy="-19" r="6.5"/><circle cx="17" cy="-9" r="6.5"/></g></g>`).join('')}
    <path d="M84 48l4 10 10 4-10 4-4 10-4-10-10-4 10-4zM322 40l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="var(--r)"/>`,
  // 桌面便利贴
  sticky: `
    <path d="M122 36h156v118l-34 34H122z" fill="var(--b)"/><path d="M278 154h-34v34z" fill="var(--k)" opacity=".22"/>
    <rect x="172" y="26" width="56" height="20" rx="3" fill="var(--w)" opacity=".75"/>
    ${[['var(--a)', 92], ['var(--r)', 70], ['var(--a)', 84], ['var(--a)', 48]].map(([c, w], i) => `<circle cx="146" cy="${72 + i * 27}" r="7" fill="${c}"/><rect x="164" y="${68 + i * 27}" width="${w}" height="8" rx="4" fill="var(--k)" opacity=".45"/>`).join('')}`,
  // 下面几张按标题里的关键词和分类选
  loop: `
    <path d="M136 112a64 64 0 0 1 112-42M264 112a64 64 0 0 1-112 42" fill="none" stroke="var(--a)" stroke-width="13" stroke-linecap="round"/>
    <path d="M254 40l0 36-36-3zM146 184l0-36 36 3z" fill="var(--a)"/><path d="M188 92l30 20-30 20z" fill="var(--r)"/>`,
  layers: `
    ${[['var(--b)', 148], ['var(--a)', 116], ['var(--r)', 84]].map(([c, y]) => `<path d="M200 ${y - 34}l92 34-92 34-92-34z" fill="${c}" stroke="var(--w)" stroke-width="4" stroke-linejoin="round"/>`).join('')}`,
  pulse: `
    ${[70, 112, 154].map((y) => `<path d="M48 ${y}H352" stroke="var(--k)" stroke-width="1.5" opacity=".16"/>`).join('')}
    <path d="M48 124h66l16-34 26 72 28-116 24 92 14-30h30l12 16h88" fill="none" stroke="var(--a)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="184" cy="46" r="9" fill="var(--r)"/>`,
  code: `
    <path d="M132 64l-50 48 50 48M268 64l50 48-50 48" fill="none" stroke="var(--a)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M222 52l-44 120" stroke="var(--r)" stroke-width="12" stroke-linecap="round"/>`,
  moon: `
    <circle cx="276" cy="74" r="32" fill="var(--r)"/>
    <path d="M20 224v-44c44-10 70-54 116-58 40-4 60 34 98 30 50-6 86-34 146-26v98z" fill="var(--b)"/>
    <path d="M20 224v-20c60 2 98-28 154-26 70 2 112 30 206 14v32z" fill="var(--a)"/>`,
  phone: `
    <rect x="112" y="40" width="82" height="148" rx="14" fill="var(--a)"/><rect x="121" y="56" width="64" height="112" rx="5" fill="var(--w)"/>
    <rect x="206" y="58" width="82" height="130" rx="14" fill="var(--b)"/><rect x="215" y="73" width="64" height="96" rx="5" fill="var(--w)"/>
    <path d="M138 110l11 12 20-24" fill="none" stroke="var(--a)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="226" y="88" width="42" height="7" rx="3.5" fill="var(--k)" opacity=".3"/><rect x="226" y="104" width="30" height="7" rx="3.5" fill="var(--k)" opacity=".3"/>
    <circle cx="247" cy="137" r="13" fill="var(--r)"/>`,
  chart: `
    <rect x="66" y="38" width="268" height="150" rx="12" fill="var(--w)" stroke="var(--k)" stroke-opacity=".16"/>
    ${[52, 74, 60, 92, 112].map((h, i) => `<rect x="${92 + i * 46}" y="${170 - h}" width="28" height="${h}" rx="5" fill="${i === 3 ? 'var(--r)' : i % 2 ? 'var(--b)' : 'var(--a)'}"/>`).join('')}
    <path d="M106 104l46-24 46 12 46-34 46-14" fill="none" stroke="var(--k)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/>`,
  pipeline: `
    <path d="M78 112H322" stroke="var(--k)" stroke-width="4" stroke-linecap="round" opacity=".3"/>
    ${['var(--a)', 'var(--a)', 'var(--r)', 'var(--b)'].map((c, i) => `<circle cx="${84 + i * 78}" cy="112" r="26" fill="${c}" stroke="var(--w)" stroke-width="5"/>`).join('')}
    ${[0, 1].map((i) => `<path d="M${73 + i * 78} 112l8 9 14-17" fill="none" stroke="var(--w)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
    <path d="M240 100v15M240 124v1" stroke="var(--w)" stroke-width="6" stroke-linecap="round"/>
    <path d="M84 70c30-34 90-34 118-4" fill="none" stroke="var(--a)" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>`,
  network: `
    <g stroke="var(--k)" stroke-width="3" opacity=".32"><path d="M200 112L104 66M200 112l104-42M200 112L122 170M200 112l92 54M104 66l18 104M304 70l-12 96"/></g>
    ${[[104, 66, 20, 'var(--b)'], [304, 70, 18, 'var(--b)'], [122, 170, 17, 'var(--a)'], [292, 166, 22, 'var(--a)']].map(([x, y, r, c]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('')}
    <circle cx="200" cy="112" r="32" fill="var(--r)" stroke="var(--w)" stroke-width="5"/>
    <path d="M186 116a20 20 0 0 1 28 0M192 123a11 11 0 0 1 16 0" fill="none" stroke="var(--w)" stroke-width="4" stroke-linecap="round"/>`,
  lock: `
    <path d="M200 30l84 28v52c0 46-36 74-84 88-48-14-84-42-84-88V58z" fill="var(--b)"/>
    <rect x="166" y="100" width="68" height="54" rx="10" fill="var(--a)"/><path d="M180 100V86a20 20 0 0 1 40 0v14" fill="none" stroke="var(--a)" stroke-width="9"/>
    <circle cx="200" cy="122" r="7" fill="var(--w)"/><path d="M200 124v14" stroke="var(--w)" stroke-width="6" stroke-linecap="round"/>`,
  box: `
    ${[[128, 128], [184, 128], [240, 128], [156, 86], [212, 86], [184, 44]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="50" height="38" rx="6" fill="${['var(--a)', 'var(--b)', 'var(--a)', 'var(--b)', 'var(--r)', 'var(--a)'][i]}"/><path d="M${x + 12} ${y + 9}v20M${x + 25} ${y + 9}v20M${x + 38} ${y + 9}v20" stroke="var(--w)" stroke-width="3" opacity=".55" stroke-linecap="round"/>`).join('')}
    <path d="M92 180c18 12 36 12 54 0s36-12 54 0 36 12 54 0 36-12 54 0" fill="none" stroke="var(--k)" stroke-width="4" stroke-linecap="round" opacity=".4"/>`,
  book: `
    <path d="M200 66c-26-20-66-24-108-16v112c42-8 82-4 108 16 26-20 66-24 108-16V50c-42-8-82-4-108 16z" fill="var(--w)" stroke="var(--k)" stroke-opacity=".2" stroke-width="2"/>
    <path d="M200 66v112" stroke="var(--k)" stroke-width="3" opacity=".35"/><path d="M262 48v52l14-11 14 11V49z" fill="var(--r)"/>
    ${[0, 1, 2, 3].map((i) => `<path d="M112 ${80 + i * 20}q36-4 70 8" fill="none" stroke="var(--a)" stroke-width="4.5" stroke-linecap="round" opacity=".55"/>`).join('')}`,
  terminal: `
    <rect x="66" y="40" width="268" height="146" rx="13" fill="var(--a)"/><path d="M66 66h268" stroke="var(--w)" stroke-opacity=".25" stroke-width="2"/>
    <circle cx="84" cy="53" r="5" fill="var(--r)"/><circle cx="100" cy="53" r="5" fill="var(--b)"/><circle cx="116" cy="53" r="5" fill="var(--w)"/>
    <path d="M90 88l14 12-14 12" fill="none" stroke="var(--w)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="118" y="96" width="112" height="8" rx="4" fill="var(--w)" opacity=".8"/><rect x="90" y="124" width="170" height="8" rx="4" fill="var(--b)"/><rect x="90" y="146" width="96" height="8" rx="4" fill="var(--b)"/><rect x="196" y="142" width="11" height="16" rx="2" fill="var(--r)"/>`,
  flower: `
    ${[[118, 96, 1], [206, 70, 1.35], [292, 112, .9]].map(([x, y, s], i) => `<path d="M${x} ${y}q${i === 1 ? 6 : -8} 60 ${i === 1 ? -4 : 6} 128" fill="none" stroke="var(--a)" stroke-width="4" stroke-linecap="round" opacity=".7"/><g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map((a) => `<ellipse rx="10" ry="19" cy="-19" transform="rotate(${a})" fill="${i === 1 ? 'var(--r)' : 'var(--b)'}"/>`).join('')}<circle r="8" fill="var(--w)"/></g>`).join('')}`,
};

const WORDS = [
  [/诗|橡树|花的树|初相遇|如果|when you|尘埃|热爱生命/i, 'flower'], [/书\]|电影|百年孤独|命若琴弦|麦克白|语录|造梦|花的名字/, 'book'],
  [/docker|容器|环境治理|数据工厂/i, 'box'], [/安全|证书/, 'lock'], [/弱网|websocket|sse|wifi|mac地址|探针|分布式|农场/i, 'network'],
  [/locust|性能|长稳|混沌|flaky|线圈/i, 'pulse'], [/流水线|jenkins|发布|灰度|左移|缺陷|git/i, 'pipeline'],
  [/报告|度量|覆盖率|画图/, 'chart'], [/app|ios|手机|openstf|移动端|客户端|可访问/i, 'phone'], [/linux|shell|ubuntu|win7|装机/i, 'terminal'],
];
const CATEGORY = { 'AI 与 Agent': 'platform', 自动化测试: 'loop', 测试工程: 'layers', 专项测试: 'pulse', 编程: 'code', 随笔: 'moon' };

hexo.extend.helper.register('art', function (post, whole) {
  const cat = post.categories && post.categories.length ? post.categories.first().name : '';
  const name = post.art || (WORDS.find(([re]) => re.test(post.title)) || [])[1] || CATEGORY[cat] || 'layers';
  if (!ART[name]) throw new Error(`没有叫 ${name} 的封面：${post.source}`);
  const tone = [...String(post.title)].reduce((n, c) => (n * 31 + c.codePointAt(0)) % 9973, 7) % 3;
  return `<div class="cover tone-${tone}"><svg viewBox="0 0 400 224" preserveAspectRatio="xMidYMid ${whole ? 'meet' : 'slice'}" aria-hidden="true">${ART[name]}</svg></div>`;
});

// mac 窗口：<%- win('标题', '附加 class') %> 内容 <%- winend() %>
hexo.extend.helper.register('win', (title, cls = '', tag = 'section') => `<${tag} class="win ${cls}"><div class="win-bar"><i></i><i></i><i></i><span>${title}</span></div><div class="win-body">`);
hexo.extend.helper.register('winend', (tag = 'section') => `</div></${tag}>`);
