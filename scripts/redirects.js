// 文章改过文件名时，在 front-matter 里写 old_path，旧网址会跳到新网址
hexo.extend.generator.register('redirects', function (locals) {
  const url_for = hexo.extend.helper.get('url_for').bind(hexo);
  return locals.posts.toArray().filter((post) => post.old_path).map((post) => {
    const to = url_for(post.path);
    return {
      path: post.old_path + 'index.html',
      data: `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>已搬到新网址</title><meta name="robots" content="noindex"><link rel="canonical" href="${hexo.config.url}${to}"><meta http-equiv="refresh" content="0; url=${to}"></head><body><a href="${to}">文章搬到这里了</a></body></html>\n`,
    };
  });
});