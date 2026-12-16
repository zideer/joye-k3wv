import { chapters } from '../data/chapters.js';
import { friends, grownups } from '../data/characters.js';
import { categories } from '../data/categories.js';
import { site, seriesPlan } from '../data/site.js';
import { stories, getStoryById, getStoryOfDay } from '../data/stories/index.js';
import { miniStoryCard, storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML, formatDate } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { readCount } from '../utils/storage.js';

const friendById = (id) => friends.find((friend) => friend.id === id);
const grownupById = (id) => grownups.find((person) => person.id === id);
const placeholder = 'images/placeholder.svg';

const hero = () => `
  <section class="hero">
    <div class="hero__text">
      <p class="eyebrow"><span class="eyebrow__line"></span>星光国际幼儿园 · 大一班 · 寒假册</p>
      <h1 class="hero__title">你好，寒假！<br /><span class="hero__name">我是于佳宜。</span></h1>
      <p class="hero__subtitle">放假的第一个早上，闹钟没响，我先醒了。书桌上贴着散学前写好的计划单，六个空格等着我。这个寒假，我冻了一串挂在树上的冰花，用第一场雪煮了一壶茶，在立春咬了一口辣萝卜，在小年被糖瓜粘住了牙，也把一盏兔子灯送给了一个走丢的小弟弟。寒假不长，可是装得下整个年。</p>
      <div class="hero__actions">
        <a class="button button--primary" href="#/stories/1">${icon('book')} 从一只空罐子读起</a>
        <a class="button button--ghost" href="#/characters">${icon('user')} 认识我的朋友们</a>
      </div>
      <div class="hero__stats" aria-label="系列数据">
        <div><strong>${site.storyCount}</strong><span>篇寒假日记</span></div>
        <div><strong>${site.chapterCount}</strong><span>个故事章节</span></div>
        <div><strong>${site.friendCount}</strong><span>位大一班朋友</span></div>
      </div>
      <div class="hero__progress">
        <div class="hero__progress-head">
          <span>我的阅读足迹</span>
          <span><strong data-read-count>${readCount()}</strong> / ${stories.length}</span>
        </div>
        <div class="progress-track"><span class="progress-bar" data-read-bar style="width:${(readCount() / stories.length) * 100}%"></span></div>
      </div>
    </div>

    <div class="hero__visual">
      <div class="hero__image-wrap">
        <img src="${asset('images/scenes/frost-window.webp')}" alt="寒假第一天的清晨，佳宜裹着被子趴在结了薄霜的窗台边，朝玻璃哈出一小片透明的圆，床脚的豆豆穿着红毛衣蜷成一团" width="1024" height="768" fetchpriority="high" />
        <span class="hero__sticker hero__sticker--top">${icon('sun')} 大班寒假</span>
        <span class="hero__sticker hero__sticker--bottom">${icon('heart')} 计划单贴好了</span>
      </div>
      <div class="hero__quote">
        ${icon('quote')}
        <p>“寒假不长，装得下整个年。”</p>
        <span>—— 于佳宜，5 岁 6 个月</span>
      </div>
    </div>
  </section>
`;

const semesterIntro = () => `
  <section class="section semester-intro" id="semester">
    <p class="eyebrow"><span class="eyebrow__line"></span>这个寒假</p>
    <h2>从“一只空罐子”，到“一盏替别人亮的灯”</h2>
    <p class="semester-intro__lead">1 月 18 日到 3 月 1 日。放假的第一个早上，窗户上结着一层薄霜；开学前的最后一夜，我把一盏兔子灯送给了一个不认识的小弟弟。中间隔着的，是 10 个普通又不太普通的日子：大寒、第一场雪、立春、小年、除夕、初一、雨水、初八、上灯夜。</p>
    <div class="semester-intro__meta">
      <div><span>时间</span><p>1 月 — 3 月</p></div>
      <div><span>年龄</span><p>5 岁 6 个月 → 5 岁 7 个月</p></div>
      <div><span>地点</span><p>家 · 老街灯会 · 无锡外婆家</p></div>
      <div><span>大事件</span><p>第一场雪 · 糖瓜粘牙 · 十二只蛋饺 · 上灯夜的兔子灯</p></div>
    </div>
  </section>
`;

const joyeIntro = () => {
  const joye = friendById('joye');
  return `
    <section class="section intro" id="joye">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>日记的主人</p>
        <h2>一个五岁半的小女孩，开始学着“等”</h2>
        <p>她会在雪还没来的时候一天开三次窗，会在人多的灯会里攥紧大人的手，会把最后一块糖瓜留到妈妈下班。她也愿意为一个走丢的小弟弟把灯递出去，为枯草底下一个针尖大的芽苞蹲很久，为外婆写一封要贴邮票的信。</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset(joye.image)}" alt="${escapeHTML(joye.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>于佳宜 · Joye · 5 岁 6 个月 → 5 岁 7 个月</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:${joye.color};--tag-soft:${joye.soft}">${joye.badge}</span>
          <h3>${escapeHTML(joye.tagline)}</h3>
          <p>${escapeHTML(joye.description)}</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“${escapeHTML(joye.quote)}”</p>
          </blockquote>
          <ul class="trait-list" aria-label="佳宜的性格关键词">
            ${joye.traits.map((trait) => `<li>${trait}</li>`).join('')}
          </ul>
          <div class="intro__facts">
            <div><span>会做的事</span><p>${escapeHTML(joye.strengths)}</p></div>
            <div><span>还在练习</span><p>${escapeHTML(joye.weakness)}</p></div>
          </div>
          <a class="text-link" href="#/characters">认识大一班的朋友们 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const petFeature = () => `
  <section class="section special-feature" id="doudou">
    <div class="special-feature__banner">
      <img src="${asset('images/scenes/doudou-freeze.webp')}" alt="冬天的客厅里，一只穿橙红色手织小毛衣的泰迪狗僵在原地，四条腿分得很开，佳宜蹲在它面前笑" width="1536" height="1024" loading="lazy" />
      <div class="special-feature__banner-text">
        <span class="special-feature__badge">${icon('heart')} 贯穿全册 · 9 篇都有它</span>
        <h2>一只学会等门的小狗</h2>
        <p>去年春天来到于家的泰迪狗，现在一岁多了。寒假里它第一次看见雪：先退后一步，再伸出一只爪子碰了碰，然后整只狗弹起来，在雪地上画出一串小梅花。除夕夜，它分到了半只没有盐的蛋饺。</p>
      </div>
    </div>
    <div class="special-feature__body">
      <div class="special-feature__copy">
        <p class="eyebrow"><span class="eyebrow__line"></span>家里多了一个成员</p>
        <h3>雪落在它鼻尖上，它打了个喷嚏</h3>
        <p>第一场雪那天，它站在门口不敢出去，鼻子贴着门缝闻了很久。我把它抱到院子里，它小心翼翼地踩了一脚，雪在它爪子底下“咯吱”一响，它吓了一跳，回头看我。后来它就在雪地里跑开了，跑一圈，回头看看我，再跑一圈，好像雪是它自己变出来的。</p>
        <div class="special-feature__actions">
          <a class="button button--primary" href="#/doudou">走进豆豆的小窝 ${icon('arrowRight')}</a>
          <a class="text-link" href="#/stories/3">先读第 03 篇 ${icon('book')}</a>
        </div>
      </div>
      <ol class="special-steps">
        ${[1, 3, 5, 6, 8, 10]
          .map((id) => getStoryById(id))
          .filter(Boolean)
          .map(
            (story) => `<li>
              <a href="#/stories/${story.id}">
                <span>${String(story.id).padStart(2, '0')}</span>
                <strong>${escapeHTML(story.title)}</strong>
                <small>${escapeHTML(story.summary.slice(0, 26))}…</small>
              </a>
            </li>`
          )
          .join('')}
      </ol>
    </div>
    <p class="special-safety">${icon('leaf')} 出门要扣好牵引绳，听见“咔”一声才算扣上；雪天路滑，牵狗要慢慢走；狗不能吃山楂、葡萄、巧克力和洋葱，年夜饭的蛋饺也要挑没有盐的。</p>
  </section>
`;

const familyMember = (person) => `
  <a class="family-card" href="#/characters#${person.id}" style="--family-color:${person.color};--family-soft:${person.soft}">
    <img src="${asset(person.image)}" alt="${escapeHTML(person.alt)}" width="900" height="1200" loading="lazy" />
    <div>
      <span>${person.role}</span>
      <h3>${person.name}</h3>
      <p>${escapeHTML(person.description.split('。')[0])}。</p>
    </div>
  </a>
`;

const familySection = () => {
  const mom = grownupById('mom');
  return `
    <section class="section family-feature" id="family">
      <div class="family-feature__top">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>我的家</p>
          <h2>妈妈守柜台，奶奶包蛋饺，爷爷扎灯，爸爸摊蛋皮</h2>
          <p>过年是妈妈店里最忙的时候，她从小年忙到开工，围裙口袋里一直揣着我给的糖瓜。奶奶扫尘、祭灶、包蛋饺，一只一只捏成金元宝的形。爷爷把“大寒到顶点，日后天渐暖”写进节气本子，雪后收了一小罐干净雪煮茶；上灯前，他用竹篾给我扎了一盏兔子灯。爸爸除夕前一天才放假，一进门就撸袖子摊蛋皮，初八又教我录“年的声音”。</p>
          <a class="text-link" href="#/stories/6">读《除夕：十二只蛋饺》 ${icon('arrowRight')}</a>
        </div>
        <figure class="family-feature__portrait">
          <img src="${asset(mom.image)}" alt="${escapeHTML(mom.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>${icon('heart')} 妈妈 · 琦王花生的坚果柜台</figcaption>
        </figure>
      </div>
      <div class="family-grid">
        ${['dad', 'grandma', 'grandpa'].map((id) => familyMember(grownupById(id))).join('')}
      </div>
    </section>
  `;
};

const teacherSection = () => {
  const mi = grownupById('teacher-mi');
  const natasha = grownupById('teacher-natasha');
  return `
    <section class="section teacher-feature duo-feature" id="teachers">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>放假了，老师还在</p>
        <h2>米老师的语音，娜塔莎老师的蛋饺</h2>
        <p>米老师把班里的小仓鼠米粒带回家过年，说“它也得过个年”。开学前一夜，群里来了一条语音：“不用带作业，带上你自己就行。”娜塔莎老师寒假学包蛋饺，蛋皮摊得圆圆的，就是总也捏不上口，急得直喊中文：“捏住！捏住！”</p>
      </div>
      <div class="duo-grid">
        <article class="duo-card" style="--duo-color:${mi.color};--duo-soft:${mi.soft}">
          <figure><img src="${asset(mi.image)}" alt="${escapeHTML(mi.alt)}" width="900" height="1200" loading="lazy" /></figure>
          <div>
            <span class="tag" style="--tag-color:${mi.color};--tag-soft:${mi.soft}">大一班班主任</span>
            <h3>米老师</h3>
            <p>${escapeHTML(mi.description)}</p>
            <a class="text-link" href="#/characters#teacher-mi">看看米老师 ${icon('arrowRight')}</a>
          </div>
        </article>
        <article class="duo-card" style="--duo-color:${natasha.color};--duo-soft:${natasha.soft}">
          <figure><img src="${asset(natasha.image)}" alt="${escapeHTML(natasha.alt)}" width="900" height="1200" loading="lazy" /></figure>
          <div>
            <span class="tag" style="--tag-color:${natasha.color};--tag-soft:${natasha.soft}">外教老师</span>
            <h3>娜塔莎老师</h3>
            <p>${escapeHTML(natasha.description)}</p>
            <a class="text-link" href="#/stories/6">读《除夕：十二只蛋饺》 ${icon('arrowRight')}</a>
          </div>
        </article>
      </div>
    </section>
  `;
};

const classmateIds = ['liwenyun', 'fangjiatong', 'du-yifei', 'yangyilu', 'zhangshenpu'];

const characterCard = (friend) => `
  <a class="character-card" href="#/characters#${friend.id}" style="--character-color:${friend.color};--character-soft:${friend.soft}">
    <div class="character-card__image">
      <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
      <span class="character-card__badge">${friend.badge}</span>
    </div>
    <div class="character-card__body">
      <h3>${friend.name}<small>${friend.age}</small></h3>
      <p>${escapeHTML(friend.tagline)}</p>
      <span class="character-card__more">${icon('arrowRight')}</span>
    </div>
  </a>
`;

const classmatesSection = () => `
  <section class="section characters-preview" id="classmates">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>我的同学们</p>
        <h2>五个人，五种把寒假过好的方式</h2>
        <p>有人盼雪是盼着玩，有人盼雪是盼着听；有人拿温度计量年味，有人把芽苞看成攥紧的小拳头。</p>
      </div>
      <a class="text-link" href="#/characters">看看所有人的故事 ${icon('arrowRight')}</a>
    </div>
    <div class="character-grid character-grid--three">
      ${classmateIds.map((id) => characterCard(friendById(id))).join('')}
    </div>
    <p class="classmates-note">${icon('heart')} 寒假里，班里的小仓鼠米粒跟着米老师回家过年，初一视频的时候，它正在跑轮里跑得正欢。</p>
  </section>
`;

const chapterNav = () => `
  <section class="section chapters-preview" id="chapters">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>两个章节</p>
      <h2>大班寒假，分成两段小路</h2>
      <p>第一段路，冷得发甜：从一只空罐子走到一颗粘牙的糖瓜。第二段路，灯笼一盏接一盏亮起来，一直亮到开学的门口。</p>
    </div>
    <div class="chapter-grid">
      ${chapters
        .map(
          (chapter) => `
        <a class="chapter-card" href="#/chapters/${chapter.id}" style="--chapter-color:${chapter.color};--chapter-soft:${chapter.soft}">
          <div class="chapter-card__cover">
            <img src="${asset(chapter.cover)}" alt="${escapeHTML(chapter.alt)}" width="1536" height="1024" loading="lazy" />
            <span class="chapter-card__range">${chapter.range}</span>
          </div>
          <div class="chapter-card__body">
            <div class="chapter-card__meta"><span>第 ${chapter.id} 章</span><span>${chapter.dateRange}</span></div>
            <h3>${chapter.title}</h3>
            <p>${escapeHTML(chapter.intro)}</p>
            <span class="chapter-card__theme">${chapter.theme}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const featuredIds = [3, 6, 10];

const storyEntrance = () => `
  <section class="section story-entrance" id="stories">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>10 篇小日记</p>
        <h2>从一只空罐子，到一盏替别人亮的灯</h2>
        <p>一壶雪水茶、一颗糖瓜、十二只蛋饺、一张旧票子、十七段“年的声音”，最后一盏送出去的兔子灯。每一个小格子，都是一天。</p>
      </div>
      <a class="text-link" href="#/stories">进入全部故事 ${icon('arrowRight')}</a>
    </div>
    <div class="story-wall" aria-label="10 篇故事快速导航">
      ${stories.map((story) => miniStoryCard(story)).join('')}
    </div>
    <div class="story-entrance__bottom">
      <div>
        <strong>从《寒假是一只空罐子》开始</strong>
        <p>可以顺着读，也可以随手翻开一页。读过的故事会被悄悄记住。</p>
      </div>
      <div class="story-entrance__actions">
        <a class="button button--primary" href="#/stories/1">从第 1 篇开始</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随手翻一篇</button>
      </div>
    </div>
    <div class="latest-stories">
      <div class="latest-stories__head">
        <h3>编辑挑出的三篇</h3>
        <span>分别关于一壶雪水茶、十二只蛋饺，和一盏替别人亮的灯</span>
      </div>
      <div class="story-grid story-grid--three">
        ${featuredIds.map((id) => storyCard(getStoryById(id))).join('')}
      </div>
    </div>
  </section>
`;

const recommendation = () => {
  const story = getStoryOfDay();
  const category = categories[story.category] ?? { label: '故事', color: '#8D735D', soft: '#FBF0D7' };
  const cover = story.cover?.src ? asset(story.cover.src) : asset(placeholder);
  return `
    <section class="section recommendation">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>今天翻到这一页</p>
          <h2>今日推荐</h2>
          <p>如果今天只读一篇，就读这个小故事吧。</p>
        </div>
        <button class="button button--ghost button--small" type="button" data-random-story>${icon('shuffle')} 换一篇</button>
      </div>
      <article class="recommend-card" style="--recommend-color:${category.color};--recommend-soft:${category.soft}">
        <a class="recommend-card__image" href="#/stories/${story.id}">
          <img src="${cover}" alt="${escapeHTML(story.cover.alt)}" width="1024" height="768" loading="lazy" />
        </a>
        <div class="recommend-card__body">
          <div class="recommend-card__meta">
            <span class="tag" style="--tag-color:${category.color};--tag-soft:${category.soft}">${category.label}</span>
            <span>第 ${story.id} 篇</span>
            <time datetime="${story.date}">${formatDate(story.date)}</time>
          </div>
          <h3><a href="#/stories/${story.id}">${escapeHTML(story.title)}</a></h3>
          <p>${escapeHTML(story.summary)}</p>
          <div class="recommend-card__actions">
            <a class="button button--primary" href="#/stories/${story.id}">${icon('book')} 读这一篇</a>
            <a class="text-link" href="#/stories">看看全部 ${icon('arrowRight')}</a>
          </div>
        </div>
      </article>
    </section>
  `;
};

const twoBigEvents = () => `
  <section class="section mall-feature" id="events">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>这个寒假的两件大事</p>
      <h2>一壶雪水茶，和一盏送出去的灯</h2>
      <p>第一场雪那天，爷爷收了一小罐干净雪，煮了一壶茶；上灯夜，我把爷爷扎了一早上的兔子灯，递给了一个走丢的小弟弟。</p>
    </div>
    <div class="mall-feature__grid">
      <article class="mall-card">
        <figure class="mall-card__image">
          <img src="${asset('images/scenes/doudou-winter-door.webp')}" alt="冬天的门口，一只穿红毛衣的泰迪狗鼻子贴着门缝，门外是灰白的天空和光秃秃的树枝，雪正一片一片落下来" width="1024" height="768" loading="lazy" />
        </figure>
        <div class="mall-card__body">
          <span class="mall-card__label">${icon('star')} 第一场雪</span>
          <h3>雪水是什么味道</h3>
          <p>雪落在树上、落在瓦上、落在豆豆的鼻尖上，声音都不一样。我接了一小碗干净的雪，看它慢慢化成一碗水。爷爷把水煮开，泡了茶，说：“这是天上下的水，要慢慢喝。”</p>
          <a class="text-link" href="#/stories/3">读《第一场雪：一壶雪水茶》 ${icon('arrowRight')}</a>
        </div>
      </article>
      <article class="mall-card">
        <figure class="mall-card__image">
          <img src="${asset('images/chapters/chapter-5.webp')}" alt="夜晚的老街，一串串红灯笼从屋檐下垂下来，佳宜牵着一盏兔子灯走在灯笼的光里，呵出的白气也被映成暖红色" width="1536" height="1024" loading="lazy" />
        </figure>
        <div class="mall-card__body">
          <span class="mall-card__label">${icon('heart')} 上灯夜</span>
          <h3>它认得路</h3>
          <p>兔子灯是爷爷用竹篾和红纸扎的，我给它画眼睛，一只圆，一只歪。我看它的时候有一点舍不得；可是那个小弟弟哭得那么伤心。我说：“给你，它认得路。”</p>
          <a class="text-link" href="#/stories/10">读《上灯夜：一盏替别人亮的灯》 ${icon('arrowRight')}</a>
        </div>
      </article>
    </div>
    <div class="mall-feature__note">
      <span>${icon('leaf')} 两件小事里的大道理</span>
      <p>煮雪水茶教我们：好东西要慢慢来，雪要一片一片落，茶要一口一口喝。送灯教我们：喜欢的东西攥在手里是暖的，送出去是亮的。这两句话，都比“你真棒”更有用。</p>
    </div>
  </section>
`;

const grandpaFeature = () => {
  const grandpa = grownupById('grandpa');
  return `
    <section class="section grandpa-feature" id="grandpa">
      <div class="grandpa-feature__grid">
        <figure class="grandpa-feature__visual">
          <img src="${asset('images/scenes/twelfth-home.webp')}" alt="腊月的家，天还没亮厨房的灯先亮了，灶上的水壶冒着白汽，窗台上一排玻璃罐里泡着八样豆子，阳台栏杆上晾着萝卜干" width="1024" height="768" loading="lazy" />
          <figcaption>${icon('leaf')} 爷爷的腊月</figcaption>
        </figure>
        <div class="grandpa-feature__copy">
          <p class="eyebrow"><span class="eyebrow__line"></span>爷爷的冬天</p>
          <h2>“大寒到顶点，日后天渐暖”</h2>
          <p>爷爷有一个记节气的小本子。大寒那天，他把“大寒到顶点，日后天渐暖”这十个字端端正正写进去，旁边记着：晴，北风二级，佳宜五岁六个月。雪后，他收了一小罐干净雪，煮了一壶雪水茶，说这是“天上下的水”。立春一到，他把萝卜切成薄片，招呼全家咬春，辣得自己先吸了一口气。</p>
          <p>上灯前，他一大早就坐在阳台上扎灯。竹篾提前泡软了，在他手里弯成一只兔子耳朵，接头用细线一缠，就牢牢的。他说，灯笼不用蜡烛，电池灯亮一整晚，也安全。${escapeHTML(grandpa.description.split('。')[1] ?? '')}。</p>
          <div class="grandpa-feature__facts">
            <div><span>爷爷的装备</span><p>旧鸭舌帽 · 一个记节气的小本子 · 一只收雪的小罐 · 泡软的竹篾</p></div>
            <div><span>我们的约定</span><p>每个节气记一笔；十三上灯，十八落灯，灯要提出去走一走</p></div>
          </div>
          <a class="text-link" href="#/stories/2">读《大寒：挂在树上的冰花》 ${icon('arrowRight')}</a>
        </div>
      </div>
      <p class="special-safety">${icon('leaf')} 收雪要挑干净的雪，煮茶、切萝卜、扎灯都由大人带着做。热水壶和剪刀不碰，灯笼里用电池灯，不用蜡烛。</p>
    </section>
  `;
};

const cultureFeature = () => {
  const items = [
    {
      image: 'images/scenes/craft-dongzhi.webp',
      alt: '小年的厨房，桌上摆着一盘糖瓜和一盘刚搓好的圆子，佳宜手上还沾着糯米粉，笑得眯起眼睛',
      kicker: '小年',
      title: '糖瓜粘住了牙',
      text: '奶奶把糖瓜摆在灶台边，说给灶王爷甜甜嘴，让他“上天言好事”。我咬了一口，牙被粘住了，说话都说不清。',
      href: '#/stories/5'
    },
    {
      image: 'images/scenes/winter-solstice.webp',
      alt: '除夕傍晚的餐桌，一家人围着桌子包蛋饺，佳宜手心托着一只歪歪的金黄蛋饺，桌上撒着一点蛋液',
      kicker: '除夕',
      title: '十二只蛋饺，十二只小元宝',
      text: '爸爸摊蛋皮，我往里放肉馅，奶奶一捏，就成了一只金元宝。十二只蛋饺在盘子里排成一圈，像一桌小小的年夜饭。',
      href: '#/stories/6'
    },
    {
      image: 'images/scenes/midautumn.webp',
      alt: '夜色里的老街，佳宜提着一只纸做的兔子灯笼，两只长耳朵透出暖黄的光，远处屋檐下挂着成串的红灯笼',
      kicker: '上灯',
      title: '一只圆眼睛，一只歪眼睛',
      text: '爷爷说：“兔子看路，一只眼看直的，一只眼看弯的。”歪得好。上灯夜，这盏灯去照了一个走丢的小弟弟。',
      href: '#/stories/10'
    }
  ];
  return `
    <section class="section culture-feature" id="culture">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>传统文化小专题</p>
          <h2>一颗糖瓜，一盘蛋饺，一盏兔子灯</h2>
          <p>这个寒假，节日不是日历上的两个字。它们是手上的动作，是鼻子里的味道，是奶奶和爷爷说的那些老话。</p>
        </div>
        <a class="text-link" href="#/culture">打开传统文化专题 ${icon('arrowRight')}</a>
      </div>
      <div class="culture-grid">
        ${items
          .map(
            (item) => `<a class="culture-card" href="${item.href}">
              <figure><img src="${asset(item.image)}" alt="${escapeHTML(item.alt)}" width="1024" height="768" loading="lazy" /></figure>
              <div>
                <span>${item.kicker}</span>
                <h3>${item.title}</h3>
                <p>${item.text}</p>
              </div>
            </a>`
          )
          .join('')}
      </div>
      <p class="special-safety">${icon('sun')} 灶台、热水、刀和蜡烛都由大人来管。小朋友可以帮着搓圆子、放肉馅、画灯眼睛，但不碰刀、不碰开水、不玩火。</p>
    </section>
  `;
};

const entryTimeline = () => {
  const milestones = [
    { date: '2026-01-18', title: '寒假是一只空罐子', text: '计划单上有六个空格，第一个红勾，我给了跳绳一百下。', href: '#/stories/1' },
    { date: '2026-01-20', title: '大寒：挂在树上的冰花', text: '冻了一夜的冰花，挂到树上，留着给太阳看。', href: '#/stories/2' },
    { date: '2026-01-29', title: '第一场雪：一壶雪水茶', text: '接了一小碗干净的雪，化成一碗水，爷爷把它煮成了茶。', href: '#/stories/3' },
    { date: '2026-02-04', title: '立春：咬一口春天', text: '萝卜薄片辣得吸气，杜一菲在枯草底下找到一个芽苞。', href: '#/stories/4' },
    { date: '2026-02-11', title: '小年：糖瓜粘住了牙', text: '祭灶的糖瓜又甜又粘，说话都说不清楚。', href: '#/stories/5' },
    { date: '2026-02-16', title: '除夕：十二只蛋饺', text: '爸爸摊蛋皮，奶奶一捏，十二只小元宝排成一圈。', href: '#/stories/6' },
    { date: '2026-02-17', title: '初一：红包里的旧字', text: '红包里不是新钱，是一张旧票子，上面有外婆的字。', href: '#/stories/7' },
    { date: '2026-02-18', title: '雨水：去无锡看外婆', text: '无锡的雨细得像在空气里飘，外婆在门口等我们。', href: '#/stories/8' },
    { date: '2026-02-24', title: '初八：把年装进罐子', text: '录了十七段声音：锅在咕嘟，豆豆在叫，文允在弹琴。', href: '#/stories/9' },
    { date: '2026-03-01', title: '上灯夜：一盏替别人亮的灯', text: '兔子灯送给走丢的小弟弟。它认得路。明天开学。', href: '#/stories/10' }
  ];
  return `
    <section class="section timeline-section">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>这个寒假的时间线</p>
        <h2>从“一只空罐子”，到“一盏替别人亮的灯”</h2>
        <p>一个五岁半的小孩，走过一个很冷的冬天，和一个很暖的年。</p>
      </div>
      <ol class="timeline">
        ${milestones
          .map(
            (item, index) => `
          <li class="timeline__item" style="--timeline-color:${index === milestones.length - 1 ? '#8B5D52' : index >= 5 ? '#A85A4E' : '#B98248'}">
            <span class="timeline__dot">${String(index + 1).padStart(2, '0')}</span>
            <div class="timeline__content">
              <span class="timeline__date">${formatDate(item.date)}</span>
              <h3><a href="${item.href}">${item.title}</a></h3>
              <p>${item.text}</p>
            </div>
          </li>
        `
          )
          .join('')}
      </ol>
    </section>
  `;
};

const philosophy = () => `
  <section class="section philosophy">
    <div class="philosophy__intro">
      <p class="eyebrow"><span class="eyebrow__line"></span>亲子共读理念</p>
      <h2>我们想写的，不是“完美小孩”</h2>
      <p>佳宜会把计划单上的格子看了又看，会在雪还没来的时候一天开三次窗，会把一块糖瓜捂在口袋里舍不得吃，也会在人多的灯会里攥紧妈妈的手。故事不急着讲道理，只把一个五岁半的小孩的寒假认真记录下来，给大人留一把一起聊天的椅子。</p>
      <a class="text-link" href="#/about">读完整的创作手记 ${icon('arrowRight')}</a>
    </div>
    <div class="principles">
      <article class="principle-card">
        <span class="principle-card__icon">${icon('clover')}</span>
        <h3>原创的人物与世界</h3>
        <p>星光国际幼儿园、大一班、于佳宜和她的朋友们，都是为这个系列独立创作的角色与场景。不复制、不仿写任何已有儿童文学的人物、语言和插画。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('leaf')}</span>
        <h3>从五岁小孩的小事出发</h3>
        <p>一场雪、一颗糖瓜、一盏送给别人的灯、一通开学前的语音。成长很少惊天动地，它更多藏在一个下午、一句“再等一下”里。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('book')}</span>
        <h3>每篇后面有“写作小课堂”</h3>
        <p>每篇故事的感想之后，都有一栏写作技巧：用了哪种修辞，句子好在哪里。孩子可以照着例子，写自己的第一场雪、自己的那只空罐子。</p>
      </article>
    </div>
    <div class="series-strip">
      <div class="series-strip__text">
        <strong>二十一个学期，六百六十个小故事</strong>
        <p>目前完整发布的是 K1-S1、K1-WV（小班寒假）、K1-S2、K2-S1、K2-WV（中班寒假）、K2-S2、K3-S1 和这一册 K3-WV（大班寒假）。其余学期只做规划，不提前用大纲或占位故事冒充正文。</p>
      </div>
      <div class="series-strip__pills">
        ${seriesPlan
          .map(
            (semester) => `<span class="series-pill ${semester.status === 'done' ? 'is-done' : ''}">${semester.code}${semester.note === '当前册' ? ' · 当前册' : semester.status === 'done' ? ' · 已完成' : ''}</span>`
          )
          .join('')}
      </div>
    </div>
  </section>
`;

export const homePage = {
  title: '',
  description: site.description,
  render: () => `
    <div class="page page--home">
      ${hero()}
      <div class="page-shell">
        ${semesterIntro()}
        ${joyeIntro()}
        ${petFeature()}
        ${familySection()}
        ${teacherSection()}
        ${classmatesSection()}
        ${chapterNav()}
        ${storyEntrance()}
        ${recommendation()}
        ${twoBigEvents()}
        ${grandpaFeature()}
        ${cultureFeature()}
        ${entryTimeline()}
        ${philosophy()}
      </div>
    </div>
  `
};
