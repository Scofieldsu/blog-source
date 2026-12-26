// 文章摘要：优先用 description，没有就取正文开头
const ENTITIES = { '&quot;': '"', '&#39;': "'", '&lt;': '<', '&gt;': '>', '&amp;': '&' };

hexo.extend.helper.register('brief', function (post, length = 96) {
  if (post.description) return post.description;
  const text = this.strip_html(post.content || '').replace(/&(quot|#39|lt|gt|amp);/g, (m) => ENTITIES[m]).replace(/\s+/g, ' ').trim();
  return text.length > length ? text.slice(0, length) + '…' : text;
});
