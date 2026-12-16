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
    text: '星光国际幼儿园、于佳宜、米老师、李文允、方嘉桐、杜一菲、杨依鹿、张申浦、小狗豆豆、娜塔莎老师，以及这 10 个寒假故事，都是为这个系列独立创作的。不复制、不模仿、不仿写任何已有儿童文学的人物关系、标志性语言、口头禅与具体情节，也不使用任何已有作品的插画或角色形象。'
  },
  {
    icon: 'leaf',
    title: '成长藏在很小的事情里',
    text: '一串挂在树上的冰花、一壶用雪水煮的茶、一颗粘住牙的糖瓜、一盏送出去的兔子灯。故事不追求惊天动地的转折，而是把一天认真看完：一个五岁多的孩子，是怎么从“我舍不得”走到“它去照别人了”的。'
  },
  {
    icon: 'heart',
    title: '不把孩子写成小大人',
    text: '佳宜会在雪还没来的时候一天开三次窗，会在灯会的人流里把手攥得紧紧的，也会在送出自己的灯之后悄悄舍不得。大人也会手忙脚乱：爸爸摊破的蛋皮，奶奶补上一点蛋液；妈妈忙到夜里回家，才把糖瓜的糖纸抚平。每个人都在自己的速度里长大。'
  },
  {
    icon: 'book',
    title: '给亲子共读留位置',
    text: '每篇故事后的两个问题，不是阅读理解考试。参考答案只是给大人的扶手，真正重要的，是孩子说出的那个也许完全不同、却属于他自己的答案。每篇之后的“写作小课堂”，则把这一篇用过的写法拆开来，给孩子一支可以自己拿起来的笔。'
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

const placeholder = 'images/placeholder.svg';

const sceneGallery = [
  { src: 'images/scenes/classroom.webp', label: '寒假空下来的教室', note: '三楼窗边还摆着一排小植物和一只仓鼠笼，门后的五条小约定还在墙上' },
  { src: 'images/scenes/doudou-nest.webp', label: '豆豆的小窝', note: '客厅靠窗的角落，一只蓝色的垫子，和一件橙红色的小毛衣' },
  { src: 'images/scenes/midautumn.webp', label: '上灯夜的老街', note: '屋檐下成串的红灯笼，石板路上走着会发光的兔子' },
  { src: 'images/scenes/winter-solstice.webp', label: '除夕的餐桌', note: '白汽糊住的窗，十二只蛋饺排成一圈小元宝' },
  { src: 'images/scenes/frost-window.webp', label: '寒假第一天的窗', note: '薄霜像谁在夜里撒了一把糖粉，哈一口气就化开一小片' },
  { src: 'images/scenes/twelfth-home.webp', label: '腊月的家', note: '四点就亮起来的厨房灯、泡在盆里的八样豆子、晾在阳台上的萝卜干' }
];

const faqs = [
  {
    q: '现在发布了哪些学期？',
    a: '这是一个计划跨越二十一个学期的长期系列。目前完整创作、完整发布的是 K1-S1（小班上学期）、K1-WV（小班寒假）、K1-S2（小班下学期）、K2-S1（中班上学期）、K2-WV（中班寒假）、K2-S2（中班下学期）、K3-S1（大班上学期）与 K3-WV（大班寒假），其中寒假册各 10 篇，学期册各 35 篇。其余学期只做世界观与时间线规划，不会用大纲、占位故事或重复内容冒充已经完成的正文。'
  },
  {
    q: '插图是怎么画出来的？',
    a: '所有插图都是为本系列单独生成的原创画面：先按每个人物写出统一的外形设定，再按每一篇的画面说明逐张生成，风格保持温暖的水彩绘本感。人物、场景和道具尽量前后一致，画面里不出现任何文字、字母或水印。'
  },
  {
    q: '需要注册吗？会收集孩子的信息吗？',
    a: '不需要注册，也没有登录、后端或数据库。收藏、已读记录和字号偏好只保存在你自己的浏览器 localStorage 里，不会上传到任何服务器，也不会收集儿童个人信息。'
  },
  {
    q: '可以怎么读？',
    a: '可以按顺序从第 1 篇读到第 10 篇，也可以按章节、分类或关键词找。更适合亲子共读：读故事，聊两个问题，再一起看看篇末的写作小课堂，让孩子自己说说，他今天有没有也遇到类似的一小步。'
  },
  {
    q: '为什么佳宜说话这么简单？',
    a: '因为她才五岁多。这一册从五岁六个月写到五岁七个月，故事刻意保留了小小孩的短句、重复和具体想法：她会说“心里那点舍不得忽然轻了”，不会说“我体会到了分享的意义”。这不是偷懒，而是这个系列最重要的真实感。'
  },
  {
    q: '豆豆是真的吗？',
    a: '豆豆是这个系列里最早出现的伙伴之一：一只白色卷毛、身上点缀橙色斑块、眉毛像两个逗号的泰迪狗。它去年春天到家，这个寒假第一次看见雪，有了第一件红毛衣。故事里它做的每件事，都按一只小狗能理解的方式写：它不懂“上灯落灯”，只懂门响和气味。'
  }
];

export const aboutPage = {
  title: '关于我们',
  description: '《佳宜时光》的创作手记：星光国际幼儿园的世界观、创作原则、K3-WV 目录、二十一学期计划，以及这个纯静态网站的制作方式。',
  render: () => `
    <div class="page page--about">
      <section class="about-hero">
        <div class="page-shell about-hero__inner">
          <div class="about-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于这个系列</p>
            <h1>一个五岁半的小女孩，<br />过了一个很暖的年。</h1>
            <p class="about-hero__lead">《佳宜时光》是一套原创中文儿童成长故事。第五册记录于佳宜在幼儿园大班寒假的 10 天：她把散学前写好的计划单贴在书桌前，冻了一串冰花挂在树上，用第一场雪煮了一壶茶，也在上灯夜，把爷爷扎的兔子灯送给了一个走丢的小弟弟。</p>
            <div class="about-hero__meta">
              <span>${icon('book')} K3-WV · 10 篇</span>
              <span>${icon('user')} 5—6 岁 · 亲子共读</span>
              <span>${icon('clover')} 星光国际幼儿园 · 大一班</span>
            </div>
          </div>
          <figure class="about-hero__image">
            <img src="${asset('images/decorations/home.webp')}" alt="家里的书桌：摊开的图画本、蜡笔、一杯温水和窗台上的一盆小植物" width="1024" height="768" fetchpriority="high" />
            <figcaption>${icon('sun')} 一本翻开的书，一盒蜡笔，一整个寒假。</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="about-section" id="world">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>世界观的起点</p>
            <h2>如果幼儿园是一张小地图</h2>
          </div>
          <div class="worldview-grid">
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('home')}</span>
              <h3>星光国际幼儿园</h3>
              <p>一所普通的城市幼儿园。大一班的教室在三楼，要走二十一级台阶。窗台上摆着一排小植物和一只仓鼠笼，门后贴着五条小约定。操场上有升旗台、滑梯和沙池，美工区的桌子上总铺着旧报纸；到了冬天，窗玻璃上会结满冰花。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('clock')}</span>
              <h3>大班寒假</h3>
              <p>故事从一月十八日的寒假第一天开始，到三月一日的上灯夜结束。大寒、第一场雪、立春、小年、除夕、初一、雨水、初八、上灯夜，一个节气接着一个节日。日期、天气和衣物尽量连续，上一件小事会在下一周留下痕迹。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('clover')}</span>
              <h3>一个寒假的一天</h3>
              <p>早上听冰在窗台上裂开的细响，中午看阳光一寸一寸移过地板，下午陪豆豆下楼踩雪，晚上把一天里最好听的声音记在心里。不上学，日子反而更长了，每一格里都能放进一件小事。</p>
            </article>
          </div>
          <blockquote class="about-quote">
            “我们想记录的不是一个孩子如何变得优秀，而是一个孩子如何慢慢学会等待，也慢慢认识自己。”
            <cite>——《佳宜时光》创作组</cite>
          </blockquote>
        </section>

        <section class="about-section" id="places">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事发生的地方</p>
            <h2>把镜头放在小事旁边</h2>
            <p>家里结满冰花的窗、客厅靠窗的狗垫、老街上的红灯笼、除夕的餐桌、腊月的厨房、无锡外婆家的屋檐。这些地方很普通，但一个五岁多小孩的一个寒假，大都发生在这些地方。</p>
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
            <p class="eyebrow"><span class="eyebrow__line"></span>K3-WV 完整目录</p>
            <h2>10 篇，一次看完</h2>
            <p>两个章节，每章五个故事。点开任意一章，可以直接进入那一篇。</p>
          </div>
          ${catalog()}
        </section>

        <section class="about-section" id="plan">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>长期计划</p>
            <h2>二十一个学期，六百六十个小故事</h2>
            <p>从幼儿园小班到小学六年级，每年上下两个学期；幼儿园每年还多一个寒假册，10 篇，其余学期 35 篇。跟着佳宜和朋友们一起长大。</p>
          </div>
          <div class="series-plan">
            ${seriesPlan
              .map(
                (semester) => `<div class="series-plan__item ${semester.status === 'done' ? 'is-done' : ''}">
                  <span class="series-plan__code">${semester.code}</span>
                  <span class="series-plan__name">${semester.semester}</span>
                  <span class="series-plan__status">${semester.status === 'done' ? `已发布 · ${semester.stories} 篇` : '规划中'}</span>
                </div>`
              )
              .join('')}
          </div>
          <p class="series-plan__note">${icon('leaf')} 我们只在正文真正完成之后，才会标记一个学期为“已发布”。规划中的学期不会提前生成虚构正文。</p>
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
              <h3>原创插图</h3>
              <p>站内不引用任何外部图片链接。这一册的 10 篇故事封面先使用统一的占位图，等插画完成后再逐张替换；章节封面、首页主图、人物设定图与专题场景图都已配齐；每张图都写好了替代文字，方便读屏与加载失败时阅读。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('leaf')}</span>
              <h3>可以安静地读</h3>
              <p>页面照顾手机、平板与桌面，支持键盘操作和减少动效偏好。正文提供四档字号，故事默认在舒适的行宽里排版。</p>
            </div>
          </div>
          <div class="about-links">
            <a class="text-link" href="#/stories">开始读故事 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/characters">认识大一班的朋友们 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/doudou">走进豆豆的小窝 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/culture">看看传统文化专题 ${icon('arrowRight')}</a>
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
              <img src="${asset('images/characters/dad.webp')}" alt="佳宜爸爸：细框眼镜、浅蓝色连帽卫衣，手里拿着一本书，站在冬天的窗前微笑" width="900" height="1200" loading="lazy" />
              <span>佳宜爸爸</span>
            </div>
            <div class="dad-note__body">
              <h3 id="dad-note-title">写给佳宜，也写给正在读的你</h3>
              <p>佳宜，翻着这些日记，爸爸常常会停下来，想起你说话时轻轻皱起的眉头，想起你跑过来抱住我时头发上阳光的味道。有些日子真实地发生过，有些是从那些日子里长出来的想象。无论哪一种，都是你长大的痕迹。</p>
              <p>这个寒假，爸爸陪你包蛋饺。第一只就破了，肉馅从破洞里探出头，像一只偷偷看热闹的小眼睛。奶奶夹了一点蛋液补上，说“破了就补，过日子也一样”。后来我们数到第十二只，你站在小板凳上，一只一只点过去。佳宜，那天爸爸想告诉你的是：破了不要紧，补一补，照样是圆的。还有关于星星——爸爸说过要教你认猎户座，一直没顾上。这个寒假我们已经说好了，星星不会跑，爸爸也不会。</p>
              <p>爸爸看见过你蹲在路边看蚂蚁，看见过你把最后一颗糖分给朋友，也看见过你明明害怕，还是把手举起来。很多瞬间你也许早就忘了，爸爸却一直记得。</p>
              <p>爸爸希望，日记里的那个你——会好奇，会心软，也会在害怕的时候再试一次——能一直住在你心里。你可以不勇敢，可以犯错，可以慢一点，也可以在累了的时候回来。家不是要你考满分的地方，是你可以放心把眼泪和心事放下的地方。</p>
              <p>等你长大，再回头看这些日记，也许会觉得幼稚，也许会奇怪爸爸为什么记得这么清楚。没关系。爸爸只希望你能记得，曾经有一个人，那么认真地看见你、爱着你，认真到连你每一个普通的日子，都舍不得错过。</p>
              <p>爸爸会一直在你身后，做那个为你高兴、也随时等你回头的人。你慢慢长大，爸爸慢慢变老，但爱你这件事，不会变。</p>
              <p class="dad-note__sign">—— 佳宜爸爸</p>
            </div>
          </div>
        </section>

        <aside class="about-footer-card">
          <span class="about-footer-card__mark">${icon('clover')}</span>
          <div>
            <h2>${site.title}</h2>
            <p>${site.english} · ${site.semester} · ${site.semesterCode}</p>
            <p class="about-footer-card__small">本作品为原创虚构故事。人物、学校与事件均为创作，如有雷同纯属巧合。人物图片与故事插图均为系列统一的原创 AI 生成画面，不使用任何已有出版物的插图或角色形象。</p>
            <span>© Joye's Golden Times 创作组</span>
          </div>
        </aside>
      </div>
    </div>
  `
};
