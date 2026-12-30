---
layout: page
title: 项目
description: 做过的原型、还在改的小工具，以及没有完成的部分。
permalink: /projects/
---

项目的代码、效果和调试过程分别放在下面的文章里。这里标的是当前记录中的状态，能运行的原型也还有待验证的地方。

<nav class="project-directory" aria-label="项目目录">
{% for project in site.data.profile.projects %}
  <a class="project-entry" href="{{ project.link | relative_url }}">
    {% if project.image %}<img class="project-entry-image" src="{{ project.image | relative_url }}" alt="{{ project.image_alt }}" loading="lazy">
    {% else %}<span class="project-entry-type" aria-hidden="true">{{ project.tag }}</span>{% endif %}
    <span class="project-entry-body">
      <span class="project-entry-meta">{{ project.tag }} · {{ project.status }}</span>
      <strong>{{ project.name }}</strong>
      <span class="project-entry-summary">{{ project.text }}</span>
    </span>
    <span class="project-entry-action">查看记录</span>
  </a>
{% endfor %}
</nav>

其他随笔和旧版实现放在[文章归档]({{ '/blog/' | relative_url }})。
