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
  { name: '跑完', owner: '于佳宜 · 五班', color: '#A9852D', soft: '#F7F0DC' },
  { name: '做表', owner: '王恒之 · 一班', color: '#567D8C', soft: '#EAF1F3' },
  { name: '画下', owner: '张依菡 · 八班', color: '#9E4A42', soft: '#F7E7E4' },
  { name: '拼抢', owner: '李子默 · 二班', color: '#B0722F', soft: '#F8EEDF' }
];

export const charactersPage = {
  title: '新朋友，老朋友',
  description: '认识初三（5）班的于佳宜、同桌何棠、学习委员秦朗、后桌罗一鸣和文娱委员江小鸥，还有散在隔壁班的四叶草老队员、五岁的弟弟于清华，与《佳宜时光》初中篇的大人们。',
  render: () => `
    <div class="page page--characters">
      <section class="characters-hero">
        <div class="page-shell characters-hero__inner">
          <div class="characters-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>${site.school} · ${site.className}</p>
            <h1>最后一百米，一起跑完</h1>
            <p class="characters-hero__subtitle">六个人，还是分在六间教室，这是初中的最后一个学期。后墙钉起倒计时牌，从一百一十翻到零：恒之把《配速总表》一天一天发进群里，依菡把毕业照和老槐树画进速写本，子默在体育中考前喊“等着瞧”，程野和清和守着各自班的晚自习。佳宜也学会了最后一课：攒了一年的力气，最后一百米再全掏。</p>
            <div class="characters-hero__meta">
              <span>${icon('clover')} 最后集合点：学校门口的老槐树</span>
              <span>${icon('user')} 队长：还是轮值</span>
            </div>
            <a class="button button--primary" href="#/stories/1">读《一百天》 ${icon('arrowRight')}</a>
            <p class="characters-hero__note">二月二十六日，初三下学期开学。教室后墙钉上一块红底白字的倒计时牌：距离中考一百一十天。韩梅开学第一课没讲题，只讲“最后一百米”：力气不是一口气使完的，攒到最后一百米，再全掏。</p>
          </div>
          <div class="characters-hero__collage" aria-label="初三（5）班新朋友五人合影">
            ${friends
              .map(
                (friend, index) => `<div class="collage-card collage-card--${index + 1}" style="--collage-color:${friend.color};--collage-soft:${friend.soft}">
                  <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" fetchpriority="${index < 2 ? 'high' : 'auto'}" />
                  <span>${friend.name}</span>
                </div>`
              )
              .join('')}
            <span class="characters-hero__badge">${icon('clover')} 初三（5）班</span>
          </div>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="characters-intro">
          <p class="characters-intro__lead">初中最后一个学期开学，教室里没有陌生人：有人跑得快，有人算得准，有人背得出从秦朝到清朝的每一个年份。</p>
          <p>这学期他们都学会了同一件事：把攒了一年的力气，在最后一百米掏出来。何棠在体育中考跑出三分二十七秒，在终点等佳宜；秦朗一模区排名四十七、二模区排名三十九，稳得像一道算好的题；罗一鸣六月十七日第一个冲出考场，喊“我自由了”；江小鸥在毕业典礼上起了个头，四十二个人接上了去年冬天欠下的那半句歌。原来的四片叶子散在六个班，新的朋友一叶一叶长出来——初中的四叶草，最后各自跑向不同的学校，却都还记得老槐树下的三年之约。</p>
        </section>

        <section class="profiles" aria-label="初三（5）班新朋友与老队员">
          ${[...friends, ...newFriends].map((friend, index) => profile(friend, index)).join('')}
        </section>

        <section class="grownups-section" aria-labelledby="grownups-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事里的大人</p>
            <h2 id="grownups-title">他们也在慢慢学着当大人</h2>
            <p>大人不是答案机器。韩梅在后墙挂起倒计时牌，说“接着跑”，又在毕业典礼上把去年欠的半句歌还给全班；爸爸在阳台用旧报纸糊瓦片风筝，说“断了线的风筝，是去了更高的地方”；妈妈蒸印着“定胜”的米糕，把白衬衫熨得笔挺；奶奶在电话里说“小满不满，干断田坎”“麦子熟了自然开镰”；老唐来谢师，还是那句“别抢跑”。</p>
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
            <img src="${asset('images/scenes/graduation.webp')}" alt="六月的学校报告厅，毕业生们站在座位间合唱，台上一位女老师笑着打拍子，灯光落在每个人脸上" width="1024" height="768" loading="lazy" />
            <span class="clover-rules__stamp">${icon('clover')} 秘密约定</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>初三（5）班</p>
            <h2 id="clover-rules-title">四叶草新约</h2>
            <p class="clover-rules__note">这是四叶草小队最早的约定，一年级写在一张作业纸上。初中最后一学期，他们把它抄进一本新本子，最后添上的那一条写着“各自跑完”——纸换了，手印还是五个，按完，六个人一起在老槐树下埋下一盒信。</p>
            <ol class="rules-list">
              ${cloverRules.map((rule, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><p>${rule}</p></li>`).join('')}
            </ol>
            <a class="text-link" href="#/stories/34">读《老槐树》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="leaf-map-section" aria-labelledby="leaf-map-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>六个班</p>
            <h2 id="leaf-map-title">每片叶子，落在不同的窗台</h2>
            <p>六间教室，一栋楼。课间十分钟，谁跑得快谁就跨两层楼见一面；跑不动的，就在食堂二楼等。程野在四班，清和在六班，一样不算新的“叶子”——他们坐在各自多出来的椅子上，负责告诉我们：北在哪一边，书该借哪一本。</p>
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
            <h2>故事跑到了最后一百米</h2>
            <p>从二月二十六日后墙上的倒计时牌，一直写到七月十五日开了八十六天的向日葵。${site.storyCount} 篇日记都按日期排好了，先从第 1 篇读起吧。</p>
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
