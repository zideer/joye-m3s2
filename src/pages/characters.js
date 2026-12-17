import { friends, newFriends, grownups, cloverRules } from '../data/characters.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { site } from '../data/site.js';

const profile = (friend, index) => {
  const reverse = index % 2 === 1;
  return `
    <article class="profile ${reverse ? 'profile--reverse' : ''}" id="${friend.id}" style="--profile-color:${friend.color};--profile-soft:${friend.soft}">
      <figure class="profile__portrait">
        <span class="profile__number">${String(index + 1).padStart(2, '0')}</span>
        <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
        <figcaption>${friend.english ? `${friend.english} · ${friend.name}` : friend.name}</figcaption>
      </figure>
      <div class="profile__content">
        <div class="profile__topline">
          <span class="tag" style="--tag-color:${friend.color};--tag-soft:${friend.soft}">${friend.badge}</span>
          <span>${friend.role}</span>
        </div>
        <h2>${friend.name}<small>${friend.english ? `${friend.english} · ` : ''}${friend.age}</small></h2>
        <p class="profile__tagline">“${escapeHTML(friend.tagline)}”</p>
        <p class="profile__description">${escapeHTML(friend.description)}</p>
        <ul class="trait-list" aria-label="${friend.name}的性格关键词">
          ${friend.traits.map((trait) => `<li>${trait}</li>`).join('')}
        </ul>
        <div class="profile__details">
          <div><span>喜欢</span><p>${friend.likes.join(' · ')}</p></div>
          <div><span>擅长</span><p>${escapeHTML(friend.strengths)}</p></div>
          <div><span>还在练习</span><p>${escapeHTML(friend.weakness)}</p></div>
        </div>
        <blockquote class="profile__quote">${icon('quote')}<p>“${escapeHTML(friend.quote)}”</p></blockquote>
        <div class="profile__footer">
          <span class="profile__stories">${friend.appears}</span>
          <a class="text-link" href="#/stories?q=${encodeURIComponent(friend.name)}">在故事里找${friend.name} ${icon('arrowRight')}</a>
        </div>
      </div>
    </article>
  `;
};

const leafMap = [
  { name: '好奇', owner: '于佳宜 · 五班', color: '#A9852D', soft: '#F7F0DC' },
  { name: '追问', owner: '王恒之 · 一班', color: '#567D8C', soft: '#EAF1F3' },
  { name: '观察', owner: '张依菡 · 八班', color: '#9E4A42', soft: '#F7E7E4' },
  { name: '热情', owner: '李子默 · 二班', color: '#B0722F', soft: '#F8EEDF' }
];

export const charactersPage = {
  title: '新朋友，老朋友',
  description: '认识初一（5）班的于佳宜、同桌何棠、学习委员秦朗、后桌罗一鸣和文娱委员江小鸥，还有散在隔壁班的四叶草老队员、快四岁的弟弟于清华，与《佳宜时光》初中篇的大人们。',
  render: () => `
    <div class="page page--characters">
      <section class="characters-hero">
        <div class="page-shell characters-hero__inner">
          <div class="characters-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>${site.school} · ${site.className}</p>
            <h1>新的春天，旧的同桌</h1>
            <p class="characters-hero__subtitle">六个人，分进了六间教室。一个学期过去，四叶草没有散，只是换了种长法：不再靠每周聚会证明什么，而是各自在班里长得好好的，一抬头，都还在。这个学期，何棠的英语从六十六分往上爬，秦朗的八百米跑过了及格线，江小鸥在小满那天给“小满班”找到了名字的出处；佳宜也学会了新的一课：挂念不用还，它自己会长。</p>
            <div class="characters-hero__meta">
              <span>${icon('clover')} 秘密集合点：食堂二楼靠窗的第四张桌子</span>
              <span>${icon('user')} 队长：还是轮值</span>
            </div>
            <a class="button button--primary" href="#/stories/2">读《见字如面》 ${icon('arrowRight')}</a>
            <p class="characters-hero__note">开学第一天，一封贴着燕子邮票的信落在传达室——去年除夕投进邮筒的那封。何棠当场没拆，放学到楼梯间才看完。有些挂念不用说出口，它会自己走到人手里。</p>
          </div>
          <div class="characters-hero__collage" aria-label="初一（5）班新朋友五人合影">
            ${friends
              .map(
                (friend, index) => `<div class="collage-card collage-card--${index + 1}" style="--collage-color:${friend.color};--collage-soft:${friend.soft}">
                  <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" fetchpriority="${index < 2 ? 'high' : 'auto'}" />
                  <span>${friend.name}</span>
                </div>`
              )
              .join('')}
            <span class="characters-hero__badge">${icon('clover')} 初一（5）班</span>
          </div>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="characters-intro">
          <p class="characters-intro__lead">新朋友是用一个学期变成老朋友的。第二个学期开学，教室里没有陌生人：有人跑得快，有人算得准，有人背得出从秦朝到清朝的每一个年份。</p>
          <p>这学期他们都学会了同一件事：陪着别人变好。何棠陪秦朗跑最后一圈；秦朗把错题本复印给全组；罗一鸣在期末大扫除时护着桌角的旧刻字；江小鸥在殷老师的送别课上起头唱《送别》。原来的四片叶子散在六个班，新的朋友一叶一叶长出来——初中的四叶草，不是凑齐的，是长齐的。</p>
        </section>

        <section class="profiles" aria-label="初一（5）班新朋友与老队员">
          ${[...friends, ...newFriends].map((friend, index) => profile(friend, index)).join('')}
        </section>

        <section class="grownups-section" aria-labelledby="grownups-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事里的大人</p>
            <h2 id="grownups-title">他们也在慢慢学着当大人</h2>
            <p>大人不是答案机器。妈妈把小学的校服洗干净，收进柜顶，说“留着，以后看得见”；爸爸说初中第一天的路要自己走一遍；韩老师在第一次家长会上只说了一句：“初中的孩子，先学做人，再学做题。”奶奶在电话里不问分数，只问：“中午的饭，吃得惯吗？”</p>
          </div>
          <div class="grownups-grid">
            ${grownups
              .map(
                (grownup) => `
              <article class="grownup-card" style="--grownup-color:${grownup.color};--grownup-soft:${grownup.soft}">
                <span class="grownup-card__avatar">${grownup.initial}</span>
                <div>
                  <span class="grownup-card__role">${grownup.role}</span>
                  <h3>${grownup.name}</h3>
                  <p>${escapeHTML(grownup.description)}</p>
                  <div class="grownup-card__likes">${grownup.likes.map((like) => `<span>${like}</span>`).join('')}</div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="clover-rules-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/scenes/school-gate.webp')}" alt="青禾初级中学门口的法桐，叶子半黄半绿，树下站着几个背着新书包的孩子" width="1024" height="768" loading="lazy" />
            <span class="clover-rules__stamp">${icon('clover')} 秘密约定</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>食堂二楼</p>
            <h2 id="clover-rules-title">四叶草新约</h2>
            <p class="clover-rules__note">这是四叶草小队最早的约定，一年级写在一张作业纸上。初一开学那天，他们把它抄进一本新本子，最后又添了新的一条——纸换了，手印还是五个，按的时候本子被风翻了一页。</p>
            <ol class="rules-list">
              ${cloverRules.map((rule, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><p>${rule}</p></li>`).join('')}
            </ol>
            <a class="text-link" href="#/stories/1">读《你在几班》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="leaf-map-section" aria-labelledby="leaf-map-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>六个班</p>
            <h2 id="leaf-map-title">每片叶子，落在不同的窗台</h2>
            <p>六间教室，一栋楼。课间十分钟，谁跑得快谁就跨两层楼见一面；跑不动的，就在食堂二楼等。程野在四班，清和在六班，一样不算新的“叶子”——他们坐在各自的多出来的椅子上，负责告诉我们：北在哪一边，书该借哪一本。</p>
          </div>
          <div class="leaf-map">
            ${leafMap
              .map(
                (leaf) => `<div class="leaf-map__item" style="--leaf-color:${leaf.color};--leaf-soft:${leaf.soft}">
                  ${icon('leaf')}
                  <strong>${leaf.name}</strong>
                  <span>${leaf.owner}</span>
                </div>`
              )
              .join('')}
          </div>
        </section>

        <aside class="characters-cta">
          <span class="characters-cta__icon">${icon('sparkle')}</span>
          <div>
            <h2>故事换了地方，问题没有</h2>
            <p>从九月一日分班榜前的那一眼，一直写到一月寒假前的最后一场雪。${site.storyCount} 篇日记都按日期排好了，先从第 1 篇读起吧。</p>
            <div class="characters-cta__actions">
              <a class="button button--primary" href="#/stories">打开故事书架</a>
              <a class="button button--ghost" href="#/about">了解整个系列 ${icon('arrowRight')}</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `
};
