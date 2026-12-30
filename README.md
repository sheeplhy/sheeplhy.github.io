# 刘飞扬的技术博客

[网站](https://sheeplhy.github.io/) · [文章](https://sheeplhy.github.io/blog/) · [项目](https://sheeplhy.github.io/projects/)

用 Jekyll 和 GitHub Pages 维护。内容是个人项目、图像调试和实习中的技术笔记。

## 内容在哪里

- `_posts/`：文章，旧链接通过各自的 permalink 保留。
- `_data/profile.yml`：首页与项目目录共用的项目和经历。
- `assets/images/isp-tuning/`：ISP 文章引用的原始截图，文件对应关系见目录中的 source-map.md。
- `_layouts/`、`_includes/`：页面模板。
- `assets/css/style.scss`、`assets/js/main.js`：样式、主题切换、文章搜索和目录。

## 本地运行

安装 Ruby 与 Bundler 后：

```sh
bundle install
bundle exec jekyll serve
```

打开 http://127.0.0.1:4000 。运行环境说明见 [GitHub 的 Jekyll 本地测试文档](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/testing-your-github-pages-site-locally-with-jekyll)。

分支和 PR 会使用官方 GitHub Pages Jekyll 构建环境检查页面，再检查站内链接与图片。此工作流仅验证，不改变现有 Pages 发布设置。

## 写作

优先保留具体输入、现象、代码、对照图和未完成项。效果截图与定量测试分别说明；没有记录的参数、指标和调试经历不补写成事实。
