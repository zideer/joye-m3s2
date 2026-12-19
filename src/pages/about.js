import { chapters } from '../data/chapters.js';
import { site, seriesPlan } from '../data/site.js';
import { getStoriesByChapter } from '../data/stories/index.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const principles = [
  {
    icon: 'clover',
    title: '原创，是第一原则',
    text: '青禾初级中学、于佳宜、何棠、秦朗、罗一鸣、江小鸥，以及这个系列里的每一个小故事，都是为它独立创作的。不复制、不模仿、不仿写任何已有儿童文学的人物关系、标志性语言、口头禅与具体情节，也不使用任何已有作品的插画或角色形象。'
  },
  {
    icon: 'leaf',
    title: '成长藏在很小的事情里',
    text: '一块倒计时牌、一次跑出三分二十九秒的体育中考、一支写了九年的笔。故事不追求惊天动地的转折，而是把一天认真看完：一个小孩是怎么从“还有一百天”走到“把今天过好”，再走到“攒了一年的力气，最后一百米再全掏”的。'
  },
  {
    icon: 'heart',
    title: '不把孩子写成小大人',
    text: '佳宜会着急、会嫉妒、会把问题憋在心里不敢举手。大人也会犯错：爸爸答应的事会忘，妈妈被一道题问得心里发虚，老师也会说错话，第二天再补一句。每个人都在自己的速度里长大。'
  },
  {
    icon: 'book',
    title: '给亲子共读留位置',
    text: '每篇故事后的两个问题，不是阅读理解考试。参考答案只是给大人的扶手，真正重要的，是孩子说出的那个也许完全不同、却属于他自己的答案。'
  }
];

const catalog = () => `
  <div class="catalog">
    ${chapters
      .map(
        (chapter) => `
      <details class="catalog__chapter" style="--catalog-color:${chapter.color};--catalog-soft:${chapter.soft}">
        <summary>
          <span class="catalog__num">第 ${chapter.id} 章</span>
          <span class="catalog__title">${chapter.title}</span>
          <span class="catalog__range">${chapter.range} · ${getStoriesByChapter(chapter.id).length} 篇</span>
          <span class="catalog__toggle">${icon('chevronDown')}</span>
        </summary>
        <ol class="catalog__list">
          ${getStoriesByChapter(chapter.id)
            .map(
              (story) => `<li><a href="#/stories/${story.id}"><span>${String(story.id).padStart(2, '0')}</span>${escapeHTML(story.title)}</a></li>`
            )
            .join('')}
        </ol>
      </details>
    `
      )
      .join('')}
  </div>
`;

const sceneGallery = site.sceneGallery;

const faqs = site.faqs;

export const aboutPage = {
  title: '关于这个系列',
  description: '《佳宜时光》的创作手记：世界观、创作原则、M3-S2 目录、初中六学期计划，以及这个纯静态网站的制作方式。',
  render: () => `
    <div class="page page--about">
      <section class="about-hero">
        <div class="page-shell about-hero__inner">
          <div class="about-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于这个系列</p>
            <h1>一个普通女孩，<br />不普通的成长。</h1>
            <p class="about-hero__lead">《佳宜时光》是一套原创中文儿童校园成长故事。这一册接着上册长：从十四岁走到十五岁的于佳宜迎来初三下学期的 ${site.storyCount} 篇新日记，也是初中篇的完结册。二月二十六日开学，教室后墙钉上一块红底白字的倒计时牌：距离中考一百一十天。韩梅没有讲“拼搏”，只说：“力气不是一口气使完的——攒到最后一百米，再全掏。”往后的日子一节一节地来：开学、百日誓师、体育中考、一模、二模、志愿表的六个格子、毕业照、六月十六和十七日的中考、毕业典礼、出分、录取、谢师、老槐树和暑假。这一册写的不是“考了多少分”，而是一个人怎样把一条跑道，跑成自己的路。</p>
            <div class="about-hero__meta">
              <span>${icon('book')} ${site.semesterCode} · ${site.storyCount} 篇</span>
              <span>${icon('user')} ${site.ageRange}</span>
              <span>${icon('clover')} ${site.school} · ${site.className}</span>
            </div>
          </div>
          <figure class="about-hero__image">
            <img src="${asset('images/scenes/countdown-board.webp')}" alt="二月底的初三教室，后墙钉着一块红底白字的倒计时牌“距离中考 110 天”，窗外的树刚冒芽" width="1024" height="768" fetchpriority="high" />
            <figcaption>${icon('sun')} 一本日记，一支铅笔，一整个学期。</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="about-section" id="world">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>世界观的起点</p>
            <h2>如果学校是一张地图</h2>
          </div>
          <div class="worldview-grid">
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('home')}</span>
              <h3>${site.school}</h3>
              <p>一所普通的城市初级中学：三栋楼，一个操场，一条种满法桐的路。这一学期从“一百天”开始：教室后墙红底白字的倒计时牌、三月八日百日誓师的口号“接着跑”、四月校园里开了三成的樱花。最后，六月十六和十七日，九年的书都装进一个透明笔袋，带进市二中的考场。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('clock')}</span>
              <h3>${site.semester}</h3>
              <p>故事从二月二十六日开学开始，到七月十五日暑假过半结束。从初春到盛夏，一个学期跟着节气和日子走：惊蛰、春分、清明、谷雨、立夏、小满、芒种、夏至；倒计时牌从一百一十翻到零。这一册的天气特别多：小雨、樱花、蝉声和很长的白天。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('clover')}</span>
              <h3>初三（5）班，最后一百米</h3>
              <p>四叶草小队还是散在六个班：恒之在一班，子默在二班，程野在四班，佳宜在五班，清和在六班，依菡在八班。最后这半年，大家各跑各的最后一百米：恒之把配速总表一天一天发进群里，依菡把毕业照和六个人的去向画进速写本，子默在体育中考前喊“等着瞧”，程野、清和守着各自班的晚自习；七月，六个人在老槐树下各报去向，埋下一盒写给三年后的信。</p>
            </article>
          </div>
          <blockquote class="about-quote">
            “我们想记录的不是一个孩子如何变得优秀，而是一个孩子如何慢慢认识自己，也认识别人。”
            <cite>——《佳宜时光》创作组</cite>
          </blockquote>
        </section>

        <section class="about-section" id="places">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事发生的地方</p>
            <h2>把镜头放在小事旁边</h2>
            <p>初三（5）班后墙上的倒计时牌、体育中考考点的电子计时屏、四月樱花落了一地的校园、五月写着六个格子的志愿表、六月市二中三号楼一楼靠窗的考场、毕业典礼的报告厅、七月学校门口的老槐树。这些地方很普通，但一个孩子的一天，大都发生在这里。</p>
          </div>
          <div class="scene-gallery">
            ${sceneGallery
              .map(
                (scene) => `<figure class="scene-card">
                  <img src="${asset(scene.src)}" alt="${escapeHTML(scene.label)}：${escapeHTML(scene.note)}" width="1024" height="768" loading="lazy" />
                  <figcaption><strong>${scene.label}</strong><span>${scene.note}</span></figcaption>
                </figure>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="principles">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>创作原则</p>
            <h2>我们认真守住的四件事</h2>
            <p>这些原则决定了故事可以写什么，也决定了什么坚决不写。</p>
          </div>
          <div class="principles-grid">
            ${principles
              .map(
                (item, index) => `<article class="principles-grid__item">
                  <span class="principles-grid__num">0${index + 1}</span>
                  <span class="principles-grid__icon">${icon(item.icon)}</span>
                  <h3>${item.title}</h3>
                  <p>${item.text}</p>
                </article>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="catalog">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>${site.semesterCode} 完整目录</p>
            <h2>${site.storyCount} 篇，一次看完</h2>
            <p>${site.chapterCount} 个章节，故事按日期一段一段排好。点开任意一章，可以直接进入那一篇。</p>
          </div>
          ${catalog()}
        </section>

        <section class="about-section" id="plan">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>长期计划</p>
            <h2>小学十二册写完，初中从这里开始</h2>
            <p>一到六年级的十二个学期已经全部完结；初中计划六个学期，跟着佳宜和她的新同学一起长大——老队员们会一直在隔壁班，等着在食堂、在放学路上、在运动会上碰头。</p>
          </div>
          <div class="series-plan">
            ${seriesPlan
              .map(
                (semester) => `<div class="series-plan__item ${semester.status === 'done' ? 'is-done' : ''}">
                  <span class="series-plan__code">${semester.code}</span>
                  <span class="series-plan__name">${semester.semester}</span>
                  <span class="series-plan__status">${semester.note}${semester.countLabel ? ` · ${semester.countLabel}` : ''}</span>
                </div>`
              )
              .join('')}
          </div>
          <p class="series-plan__note">${icon('leaf')} 小学十二册（四百三十四篇）和初中六册已经全部完结；这一册是初中篇的最后一册，写给每个把一条跑道跑成自己路的人。</p>
        </section>

        <section class="about-section" id="site">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于这个网站</p>
            <h2>一个安静的纯静态小站</h2>
          </div>
          <div class="site-facts">
            <div class="site-facts__item">
              <span>${icon('book')}</span>
              <h3>不依赖后端</h3>
              <p>网站由 Vite 构建，使用原生 HTML、CSS 和 JavaScript。没有账号、数据库、追踪脚本，也没有收集任何个人信息。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('heart')}</span>
              <h3>收藏留在本地</h3>
              <p>收藏、阅读进度和字号偏好只保存在浏览器的 localStorage 中。换一台设备、换一个浏览器，它们不会跟着走。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('sun')}</span>
              <h3>所有图片都在本地</h3>
              <p>站内不引用任何外部图片链接。每张插画都以本地 WebP 文件加载，并为图片准备了替代文字与本地占位图。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('leaf')}</span>
              <h3>可以安静地读</h3>
              <p>页面照顾手机、平板与桌面，支持键盘操作和减少动效偏好。正文提供四档字号，故事默认在舒适的行宽里排版。</p>
            </div>
          </div>
          <div class="about-links">
            <a class="text-link" href="#/stories">开始读故事 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/characters">认识新同学与老队员 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="about-section" id="faq">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>常见问题</p>
            <h2>一些被问过的问题</h2>
          </div>
          <div class="faq-list">
            ${faqs
              .map(
                (faq) => `<details class="faq-item">
                  <summary>${escapeHTML(faq.q)}<span>${icon('chevronDown')}</span></summary>
                  <p>${escapeHTML(faq.a)}</p>
                </details>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="dad-note">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>写信的人</p>
            <h2>佳宜爸爸的寄语</h2>
          </div>
          <div class="dad-note">
            <div class="dad-note__portrait">
              <img src="${asset('images/characters/dad.webp')}" alt="佳宜爸爸：细框眼镜、浅蓝色连帽卫衣，手里拿着一本书，站在落满阳光的窗边微笑" width="900" height="1200" loading="lazy" />
              <span>佳宜爸爸</span>
            </div>
            <div class="dad-note__body">
              <h3 id="dad-note-title">写给佳宜，也写给正在读的你</h3>
              ${site.dadNote.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}
              <p class="dad-note__sign">—— 佳宜爸爸</p>
            </div>
          </div>
        </section>

        <aside class="about-footer-card">
          <span class="about-footer-card__mark">${icon('clover')}</span>
          <div>
            <h2>${site.title}</h2>
            <p>${site.english} · ${site.semester} · ${site.semesterCode}</p>
            <p class="about-footer-card__small">本作品为原创虚构故事。人物、学校与事件均为创作，如有雷同纯属巧合。插画为原创 AI 生成画面，不使用任何已有出版物的插图或角色形象。</p>
            <span>© Joye's Golden Times 创作组</span>
          </div>
        </aside>
      </div>
    </div>
  `
};
