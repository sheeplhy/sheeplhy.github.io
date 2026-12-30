(function () {
  const root = document.documentElement;
  const themeToggle = document.querySelector('.theme-toggle');
  function updateThemeButton() {
    const dark = root.dataset.theme === 'dark';
    themeToggle?.setAttribute('aria-pressed', String(dark));
    themeToggle?.setAttribute('aria-label', dark ? '切换浅色模式' : '切换深色模式');
  }
  updateThemeButton();
  themeToggle?.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (error) {}
    updateThemeButton();
  });

  const copyButton = document.querySelector('[data-copy-email]');
  copyButton?.addEventListener('click', async function () {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.copyEmail);
      copyButton.textContent = '已复制';
    } catch (error) {
      copyButton.textContent = '请长按邮箱复制';
    }
    window.setTimeout(function () { copyButton.textContent = '复制邮箱'; }, 2200);
  });

  const search = document.querySelector('#post-search');
  if (search) {
    const rows = Array.from(document.querySelectorAll('.archive-row'));
    const count = document.querySelector('#search-count');
    const empty = document.querySelector('#search-empty');
    document.querySelector('.archive-search').hidden = false;
    search.form.addEventListener('submit', function (event) { event.preventDefault(); });
    function filterPosts() {
      const words = search.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
      let visible = 0;
      rows.forEach(function (row) {
        row.hidden = !words.every(function (word) { return row.dataset.search.toLocaleLowerCase().includes(word); });
        if (!row.hidden) visible += 1;
      });
      count.textContent = visible + ' 篇文章';
      empty.hidden = visible > 0;
    }
    search.addEventListener('input', filterPosts);
    filterPosts();
  }

  const article = document.querySelector('#post-content');
  const toc = document.querySelector('#post-toc');
  if (article && toc) {
    const headings = Array.from(article.querySelectorAll('h2'));
    if (headings.length > 1) {
      headings.forEach(function (heading, index) {
        if (!heading.id) heading.id = 'section-' + (index + 1);
        const link = document.createElement('a');
        link.href = '#' + encodeURIComponent(heading.id);
        link.textContent = heading.textContent;
        toc.appendChild(link);
      });
      document.querySelector('.post-sidebar').hidden = false;
      document.querySelector('.post-toc').open = window.matchMedia('(min-width: 1151px)').matches;
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
          const current = entries.find(function (entry) { return entry.isIntersecting; });
          if (!current) return;
          toc.querySelectorAll('a').forEach(function (link) {
            if (decodeURIComponent(link.hash.slice(1)) === current.target.id) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        }, { rootMargin: '0px 0px -65% 0px' });
        headings.forEach(function (heading) { observer.observe(heading); });
      }
    }
    article.querySelectorAll('img').forEach(function (img) {
      img.loading = 'lazy';
      img.decoding = 'async';
      if (img.closest('a')) return;
      const link = document.createElement('a');
      link.href = img.src;
      link.target = '_blank';
      link.rel = 'noopener';
      link.className = 'image-link';
      link.setAttribute('aria-label', '查看原图：' + img.alt + '（新窗口）');
      img.replaceWith(link);
      link.appendChild(img);
    });
  }
})();
