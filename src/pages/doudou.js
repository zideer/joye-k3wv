import { getStoryById } from '../data/stories/index.js';
import { storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const stops = [
  {
    id: 'name',
    kicker: '第一站 · 名字',
    title: '两条像逗号的眉毛',
    image: 'images/scenes/doudou-name.webp',
    alt: '客厅的地板上，佳宜盘腿坐着，一只白色卷毛、身上有橙色斑块的小泰迪狗仰头看她，两条小眉毛像两个逗号',
    paragraphs: [
      '去年春天，妈妈从同事家抱回一只小狗。它只有一只鞋盒那么大，白色的卷毛上点缀着许多橙色的斑块，像有人把一小块一小块的橘子皮贴在了它身上。',
      '最特别的是它的两条小眉毛：短短的，弯弯的，一高一低，像两个小逗号。佳宜看着它，忽然就想起了奶奶煮的赤豆汤里浮着的那几颗豆子——于是它有了名字：豆豆。',
      '名字这个东西很奇怪。没有名字的时候，它只是一只小狗；有了名字以后，它就成了“我们家的”。'
    ]
  },
  {
    id: 'snow',
    kicker: '第二站 · 初雪',
    title: '雪落在它鼻尖上，它打了个喷嚏',
    image: 'images/scenes/doudou-winter-door.webp',
    alt: '冬天的门口，豆豆坐在门内，身上穿着小毛衣，鼻子贴着门缝，门外是灰白的天空、光秃秃的树枝和正在飘落的雪',
    paragraphs: [
      '第一场雪那天早上，豆豆站在门口不敢出去。它把鼻子贴在门缝上，闻了很久——外面的世界换了一种味道，凉凉的，干净的，还带一点铁一样的腥气。',
      '佳宜把它抱到院子里。它先退后一步，再伸出一只爪子，轻轻碰了碰雪。雪在它爪子底下“咯吱”一响，它吓了一跳，回头看她，好像这声音是她弄出来的。',
      '后来它就在雪地里跑开了。跑一圈，回头看看她；再跑一圈，雪地上留下一串小梅花。它不知道“寒假”是什么，可它知道，今天有人一整天都在家。'
    ]
  },
  {
    id: 'sweater',
    kicker: '第三站 · 毛衣',
    title: '穿上毛衣，它就不会走路了',
    image: 'images/scenes/doudou-freeze.webp',
    alt: '冬天的客厅里，一只穿橙红色手织小毛衣的泰迪狗僵在原地，四条腿分得很开，佳宜蹲在它面前笑',
    paragraphs: [
      '天冷了，奶奶拆了一件旧毛衣，给豆豆织了一件小毛衣。橙红色的，领口收得刚刚好，尾巴那里还留了一个洞。',
      '第一次穿上的时候，豆豆像被谁按了开关，“啪”地僵住，四条腿分得很开，走三步就往旁边一坐。它扭头想咬背上的毛衣，咬了两下没咬到，很委屈地看了佳宜一眼。',
      '可是下楼以后，风那么大，它一次也没有抖。它走得有点别扭，却一直走在佳宜左边——那是它早就学会的位置。'
    ]
  },
  {
    id: 'newyear',
    kicker: '第四站 · 除夕',
    title: '半只没有盐的蛋饺',
    image: 'images/scenes/doudou-nest.webp',
    alt: '除夕夜，豆豆趴在自己的窝边，前面的小碗里摆着半只没有盐的蛋饺，屋里的灯光暖暖的',
    paragraphs: [
      '除夕那天，厨房的香味一层一层往客厅里涌。豆豆的鼻子一直动，尾巴在沙发边轻轻扫地。它不敢进厨房，就把下巴搁在门槛上，眼睛跟着每个人转。',
      '爸爸给它留了半只没有盐的蛋饺。奶奶说，狗不能吃咸的，年夜饭再香，它也只能吃这一小份。它把蛋饺叼到窝边，吃得很慢，吃完还舔了三遍碗。',
      '鞭炮响起来的时候，它“嗖”地钻进窝里，只露出一个屁股。佳宜蹲在窝边陪它，把手放在它背上。过了一会儿，那个屁股慢慢转过来，一颗脑袋拱进她的手心里。'
    ]
  },
  {
    id: 'lantern',
    kicker: '第五站 · 上灯',
    title: '它不懂灯，可它懂“回来”',
    image: 'images/scenes/doudou-moon.webp',
    alt: '上灯夜的阳台，小桌上摆着一碗圆子和一盏小灯，月亮又圆又亮，豆豆坐得笔直，鼻子凑近碗边闻',
    paragraphs: [
      '上灯夜，佳宜提着爷爷扎的兔子灯出门。豆豆送到门口，被奶奶抱在怀里，四条腿在空中划，像在游一场看不见的泳。',
      '灯会上人很多，灯也很多。回家的路上，她把送出去的灯想了一遍又一遍——想它现在在谁手里，照着什么路。',
      '门一开，豆豆先冲上来，尾巴摇得像一把小扇子。它不懂灯，不懂上灯落灯，可它懂“回来”。它把下巴搁在她的膝盖上，热乎乎的一小团。'
    ]
  }
];

const stopSection = (stop, index) => `
  <article class="stop" id="${stop.id}">
    <div class="stop__marker" aria-hidden="true"><span>${String(index + 1).padStart(2, '0')}</span></div>
    <figure class="stop__image">
      <img src="${asset(stop.image)}" alt="${escapeHTML(stop.alt)}" width="1536" height="1024" loading="lazy" />
    </figure>
    <div class="stop__body">
      <p class="eyebrow"><span class="eyebrow__line"></span>${stop.kicker}</p>
      <h2>${stop.title}</h2>
      ${stop.paragraphs.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}
    </div>
  </article>
`;

const profile = [
  { label: '名字', value: '豆豆', note: '因为两条眉毛像两个逗号，也因为奶奶的赤豆汤' },
  { label: '品种', value: '泰迪', note: '白色卷毛，身上点缀许多橙色斑块' },
  { label: '到家', value: '2 月 28 日', note: '去年春天，妈妈从同事家抱回来' },
  { label: '年龄', value: '一岁多', note: '比刚来时高了一个头，牵引绳换成了长一点的那根' },
  { label: '喜欢', value: '雪、肉干、拖鞋、等开门', note: '还有佳宜回家时那一声门响' },
  { label: '害怕', value: '鞭炮、黑、洗澡水、大狗', note: '还有甩起来的跳绳——绳子带的风，它不喜欢' }
];

const profileList = () =>
  profile
    .map(
      (item) => `
      <li class="pet-note__item">
        <span class="pet-note__label">${escapeHTML(item.label)}</span>
        <strong>${escapeHTML(item.value)}</strong>
        <span class="pet-note__note">${escapeHTML(item.note)}</span>
      </li>`
    )
    .join('');

const relatedStories = () => {
  const ids = [1, 3, 5, 6, 8, 10];
  return `
    <section class="section related-stories">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>豆豆出场的故事</p>
          <h2>六个日子，一只小狗</h2>
        </div>
        <a class="text-link" href="#/stories?category=pets">按“豆豆与动物”分类翻 ${icon('arrowRight')}</a>
      </div>
      <div class="story-grid">
        ${ids
          .map((id) => getStoryById(id))
          .filter(Boolean)
          .map((story) => storyCard(story))
          .join('')}
      </div>
    </section>
  `;
};

export const doudouPage = {
  title: '豆豆的小窝',
  description:
    '豆豆是于家的一只泰迪狗：白色卷毛、橙色斑块、两条像逗号的眉毛。这个寒假，它第一次看见雪，穿上了奶奶织的红毛衣，分到半只没有盐的蛋饺，也学会了在门口等一个人回来。',
  render: () => `
    <div class="page page--wuxi">
      <section class="special-hero special-hero--wuxi">
        <div class="page-shell special-hero__inner">
          <div class="special-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>豆豆的小窝 · 第 01—10 篇</p>
            <h1>它叫豆豆，<br />已经一岁多了</h1>
            <p class="special-hero__lead">去年春天，妈妈从同事家抱回一只泰迪狗。它只有一只鞋盒那么大，白毛上点缀着橙色的斑，两条小眉毛像两个逗号。这个寒假，它第一次看见雪，有了第一件红毛衣，也学会了在门口等一个出去看灯的人回来。</p>
            <div class="special-hero__meta">
              <span>${icon('sun')} 2 月 28 日到家</span>
              <span>${icon('book')} 泰迪 · 白色卷毛</span>
              <span>${icon('heart')} 于家的一口人</span>
            </div>
            <a class="button button--primary" href="#/stories/3">从它的第一场雪读起 ${icon('arrowRight')}</a>
          </div>
          <figure class="special-hero__image special-hero__image--wide">
            <img src="${asset('images/scenes/doudou-sweater.webp')}" alt="冬天的楼下，一只穿橙红色手织小毛衣的白色卷毛泰迪狗站着，四条腿分得很开，尾巴轻轻摇" width="1536" height="1024" fetchpriority="high" />
            <figcaption>${icon('heart')} 豆豆 · 一岁多的小泰迪</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="special-intro">
          <p class="special-intro__lead">一只小狗不会说话。它用鼻子闻，用尾巴摇，用一声很细的“嗯”告诉你它想下楼。</p>
          <p>这个专题把它这一个寒假的事收在一起：名字的来历、第一场雪踩出的第一串小梅花、第一件不会走路的小毛衣、除夕的半只蛋饺，还有一个关于“回来”的答案。</p>
        </section>

        <div class="stop-list">
          ${stops.map((stop, index) => stopSection(stop, index)).join('')}
        </div>

        <section class="reunion-note">
          <div class="reunion-note__head">
            <span class="reunion-note__icon">${icon('heart')}</span>
            <div>
              <p class="eyebrow"><span class="eyebrow__line"></span>小档案</p>
              <h2>豆豆的六件事</h2>
            </div>
          </div>
          <ul class="pet-note">
            ${profileList()}
          </ul>
          <div class="reunion-note__links">
            <a class="text-link" href="#/stories/3">读《第一场雪：一壶雪水茶》 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/stories/6">读《除夕：十二只蛋饺》 ${icon('arrowRight')}</a>
          </div>
        </section>

        ${relatedStories()}

        <aside class="special-note">
          <span class="special-note__icon">${icon('leaf')}</span>
          <div>
            <h2>和狗相处的小提醒</h2>
            <p>遇到不认识的狗，先问主人“我可以摸它吗”，再把手慢慢伸过去，让它先闻一闻；不要从背后突然摸，也不要在它吃饭、睡觉时打扰。出门一定扣好牵引绳，听见“咔”一声；天冷了给短毛的狗穿件薄衣，回家就要脱掉；狗不能吃山楂、葡萄、巧克力和洋葱，咸的东西一口也不能多。这些都写进了故事里：豆豆怕过大狗，也在鞭炮响的时候躲进过窝里。</p>
          </div>
        </aside>
      </div>
    </div>
  `
};
