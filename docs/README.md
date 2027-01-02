---
home: true
layout: BlogWithUptime
sidebar: false
icon: home
title: 博客主页
siteStartTime: "2022-05-02T09:18:36+08:00"
head:
  - - script
    - id: preload-random-cover
    - |
      if (navigator.onLine) {
        const cover = document.createElement("link");
        cover.rel = "preload";
        cover.as = "image";
        cover.fetchPriority = "high";
        cover.id = "random-cover";
        cover.href = "https://picsum.photos/seed/" + Math.random().toString(36).slice(2) + "/1920/1080.webp";
        document.head.append(cover);
        document.documentElement.style.setProperty("--initial-cover", "url(" + cover.href + ")");
      }
heroText: Weiser 的个人网站
heroFullScreen: true
tagline: 至臻之境，他得以在巅峰成就中品味凯旋；至暗时刻，他亦以孤勇之姿虽败犹荣。他的身影，永不湮没于怯懦者的苍白行列。
signature:
  english: |-
    Who at the best knows in the end the triumph of high achievement,
    and who at the worst, if he fails, at least fails while daring greatly,
    so that his place shall never be with those cold and timid souls
    who neither know victory nor defeat.
  author: 西奥多·罗斯福
  authorEnglish: Theodore Roosevelt
  source: https://www.trlibrary.com/tr/speeches/man-in-the-arena
footer: >-
  <div class="home-footer">
    <div class="home-footer__grid">
      <section class="home-footer__section home-footer__about">
        <h2>Weiser 的个人网站</h2>
        <p>记录学习、技术、项目实践与交易思考。</p>
        <div id="home-site-uptime" class="home-footer__uptime"></div>
        <div class="home-footer__links home-footer__contact">
          <a href="https://github.com/xwzbupt" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="/general/wechat.html">微信</a>
        </div>
      </section>
      <section class="home-footer__section">
        <h2>本站技术</h2>
        <div class="home-footer__links">
          <a href="https://vuejs.press/" target="_blank" rel="noopener noreferrer">VuePress</a>
          <a href="https://theme-hope.vuejs.press/zh/" target="_blank" rel="noopener noreferrer">Theme Hope</a>
          <a href="https://pages.github.com/" target="_blank" rel="noopener noreferrer">GitHub Pages</a>
        </div>
      </section>
      <section class="home-footer__section">
        <h2>站内导航</h2>
        <div class="home-footer__links">
          <a href="/home.html">项目实践</a>
          <a href="/about/guide.html">关于本站</a>
          <a href="/about/cv.html">个人简历</a>
        </div>
      </section>
      <section class="home-footer__section">
        <h2>友情链接</h2>
        <div class="home-footer__links">
          <a href="https://128bit.top" target="_blank" rel="noopener noreferrer">Dixeran</a>
          <a href="https://ddadaal.me" target="_blank" rel="noopener noreferrer">ddadaal</a>
        </div>
      </section>
    </div>
    <div class="home-footer__bottom">
      <span>© 2022–至今 Weiser · 用热爱记录成长</span>
    </div>
  </div>
copyright: false
---
