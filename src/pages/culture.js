import { getStoryById } from '../data/stories/index.js';
import { storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const placeholder = 'images/placeholder.svg';

const crafts = [
  {
    id: 'xiaonian',
    kicker: '小年',
    title: '一颗糖瓜，一支竹竿，和一盒“失物招领”',
    image: 'images/scenes/craft-dongzhi.webp',
    alt: '小年的厨房，灶台边摆着一小碟裹着白芝麻的糖瓜，桌上放着一只掉了红漆的旧铁皮盒，佳宜手上还沾着一点粉末',
    stories: [5],
    lead: '腊月廿四，小年。早上还没起床，就听见客厅里“哗啦哗啦”响——奶奶把鸡毛掸子绑在长竹竿上，正举着它够天花板。',
    paragraphs: [
      '扫尘的“尘”，就是“陈”。奶奶说，扫尘就是把一年的旧东西、旧灰尘都请出去。鸡毛掸子在吊灯顶上转一圈，灰落下来，在阳光里飘，像一群很小很小的、不慌不忙的鸟。',
      '扫完尘，奶奶从柜子最上层拿下一只旧铁皮盒，盖子上的红漆掉了一块。里面是她这一年捡的小东西：一只红手套、两枚纽扣、一把小钥匙，还有一个很小很小的奥特曼。“过年了，都该回家。”我们把盒子送到门卫室，贴了一张“失物招领”。',
      '中午，奶奶端出一小碟糖瓜。糖瓜圆圆胖胖，裹着白芝麻，闻着有点焦，有点甜。它先摆在灶台边，给灶王爷“甜甜嘴”。奶奶说：“他嘴巴甜，说起话来就甜。”',
      '我咬了一口，牙被黏住了，不敢动。奶奶倒了半杯温水：“含一口，慢慢地，等它化。”甜从牙缝里一点一点化开，厚厚的、温温的，像一床小被子盖在舌头上。'
    ],
    activities: ['和大人一起扫尘，把自己的书桌从上往下擦一遍', '找一只盒子，把捡到的小东西收好，交给门卫或失物招领处', '尝一小口糖瓜或麦芽糖，记得含一含再咽'],
    safety: '扫尘够高处要大人来，小朋友不要踩凳子举竹竿。糖瓜黏，要小口含化，不要边跑边吃；掉过牙的地方更要小心。'
  },
  {
    id: 'chuxi',
    kicker: '除夕',
    title: '十二只蛋饺，像十二个小月亮',
    image: 'images/scenes/winter-solstice.webp',
    alt: '除夕的餐桌，一家人围着桌子包蛋饺，佳宜站在小板凳上指着盘子里金黄的蛋饺数数，窗玻璃被蒸汽糊白了',
    stories: [6],
    lead: '除夕早上一睁眼，我就闻到了香味。不是一种香，是很多种香摞在一起：炖肉的香，炸丸子的香，还有一点点甜的、蒸糕的香。',
    paragraphs: [
      '厨房的窗玻璃全白了，被蒸汽糊成一块磨砂玻璃。爸爸除夕前一天才到家，一进门就说“妈，明天我摊蛋皮”。他的蛋皮第一只就破了，肉馅从破洞里探出头，像一只偷偷看热闹的小眼睛。奶奶夹了一点蛋液补上：“破了就补。过日子也一样。”',
      '“佳宜，你来数，我们要包十二只。”奶奶说，“一年十二个月，一只蛋饺，盖住一个月。”我站到小板凳上数：一只，两只……十二只蛋饺排成一圈，像十二个小元宝，也像十二个小月亮。',
      '太奶奶坐在藤椅上，看着盘子说，她小时候过年才有一点点肉，一只蛋饺要切成四份。那时候的灯是一盏煤油灯，灯芯要剪，火苗大了要剪小。“灯照得不大，只照得亮一圈——一圈人脸，一圈碗。”',
      '我看看桌子：爸爸在摊蛋皮，妈妈在洗菜，爷爷在剁馅，奶奶在数数，太奶奶在笑。原来我们现在，也围着一圈人脸，一圈碗。'
    ],
    activities: ['帮大人数一数今晚的蛋饺或饺子，够不够一人一只', '学一句年夜饭的吉祥话，说给家里人听', '吃完年夜饭，和家人说说这一年最开心的一天'],
    safety: '摊蛋皮、下油锅都由大人来，小朋友离灶台远一点。数蛋饺的时候站在稳的地方，不要拽桌布。'
  },
  {
    id: 'shangdeng',
    kicker: '上灯',
    title: '一只圆眼睛，一只歪眼睛',
    image: 'images/scenes/midautumn.webp',
    alt: '夜色里的老街，佳宜提着一只纸做的兔子灯笼，两只长耳朵透出暖黄的光，远处屋檐下挂着成串的红灯笼',
    stories: [10],
    lead: '正月十三，上灯。爷爷说，老苏州的规矩：十三上灯，十八落灯。上灯这天，家家把新扎的灯提出来走一走，让灯先认得路。',
    paragraphs: [
      '兔子灯是爷爷用竹篾和红纸扎的。竹篾提前泡软了，在他手里弯成一只耳朵，接头用细线一缠，就牢牢的。我在兔子脸上画眼睛，左眼画圆了，右眼画歪了。“歪得好。”爷爷说，“兔子看路，一只眼看直的，一只眼看弯的。”',
      '灯里不用蜡烛，安的是电池小灯。“蜡烛有火，灯笼会倒，会碰，纸一碰火就着。”爷爷说。暖黄的光从红纸里透出来，整只兔子像一颗会走路的小太阳。',
      '上灯吃圆子，落灯吃面。我吃了六个汤圆才出门。老街已经亮了，远远看去不是一条街，是一条河——一条红的、暖的、慢慢流动的河。',
      '灯会上，张申浦举着一盏不肯亮的剑灯数人头，杨依鹿的莲花灯一按就开花，杜一菲的灯谜写在兔子画下面。后来，我把我的兔子灯，给了一个走丢的小弟弟。我说：“它认得路。”'
    ],
    activities: ['用纸和竹签做一只简单的兔子灯（灯里用电池小灯）', '上灯夜牵着大人的手去看灯，数一数有几种灯', '猜一个灯谜，或者自己编一个'],
    safety: '灯笼里用电池小灯，不用蜡烛；灯会人多，牵好大人的手，不逆着人流走，走散了就找穿制服的人。'
  }
];

const craftSection = (craft, index) => `
  <article class="craft" id="${craft.id}" style="--craft-index:${index}">
    <figure class="craft__image">
      <img src="${asset(craft.image)}" alt="${escapeHTML(craft.alt)}" width="1024" height="768" loading="lazy" />
      <figcaption>${icon('sparkle')} ${craft.kicker} · 大一班的寒假</figcaption>
    </figure>
    <div class="craft__body">
      <p class="eyebrow"><span class="eyebrow__line"></span>第 ${String(index + 1).padStart(2, '0')} 个节日</p>
      <h2>${craft.title}</h2>
      <p class="craft__lead">${escapeHTML(craft.lead)}</p>
      ${craft.paragraphs.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}
      <div class="craft__activities">
        <h3>${icon('clover')} 可以一起做的小事</h3>
        <ul>${craft.activities.map((activity) => `<li>${escapeHTML(activity)}</li>`).join('')}</ul>
      </div>
      <p class="craft__safety">${icon('sun')} ${escapeHTML(craft.safety)}</p>
      <div class="craft__stories">
        ${craft.stories
          .map((id) => {
            const story = getStoryById(id);
            return `<a class="craft__story" href="#/stories/${story.id}">
              <span>第 ${String(story.id).padStart(2, '0')} 篇</span>
              <strong>${escapeHTML(story.title)}</strong>
              ${icon('arrowRight')}
            </a>`;
          })
          .join('')}
      </div>
    </div>
  </article>
`;

const solarSection = () => {
  const terms = [
    { id: 2, name: '大寒', text: '一年里最冷的日子。冻了一夜的冰花从杯子里脱出来，挂到树上，留给太阳看。' },
    { id: 3, name: '第一场雪', text: '雪落在树上、瓦上、鼻尖上，声音都不一样。爷爷收了一小罐干净雪，煮了一壶雪水茶。' },
    { id: 4, name: '立春', text: '风忽然软下来。萝卜切成薄片，咬一口，辣得吸气——这就是“咬春”。' },
    { id: 8, name: '雨水', text: '无锡的雨细得像在空气里飘。外婆在门口等我们，手里还拿着那把旧伞。' }
  ];
  return `
    <section class="section spring-feature" id="solar">
      <div class="spring-feature__grid">
        <figure class="spring-feature__image">
          <img src="${asset('images/scenes/frost-window.webp')}" alt="清晨的窗户上结满冰花，佳宜裹着被子趴在窗台边，用指尖在冰花间哈出一小片透明的圆" width="1024" height="768" loading="lazy" />
          <figcaption>${icon('sun')} 爷爷的节气小本子</figcaption>
        </figure>
        <div class="spring-feature__copy">
          <p class="eyebrow"><span class="eyebrow__line"></span>节气小专题 · 从大寒到雨水</p>
          <h2>冷不是一天来的，春天也不是</h2>
          <p>爷爷有一个小本子，记天气，也记日子。大寒那天，他写下“大寒到顶点，日后天渐暖”；第一场雪那天，他记下“雪，北风二级，佳宜接了一碗雪”；立春那天，他只写了三个字：“风软了”。一个寒假，就在纸上走完了。</p>
          <ul class="rules-list">
            ${terms
              .map(
                (term) => `<li><span>${term.name}</span><p>${term.text} <a class="text-link" href="#/stories/${term.id}">读这一篇 ${icon('arrowRight')}</a></p></li>`
              )
              .join('')}
          </ul>
          <a class="text-link" href="#/chapters/1">走进第 1 章 · 冷得发甜 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const relatedStories = () => {
  const ids = [2, 4, 5, 8, 10];
  return `
    <section class="section related-stories">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>把这个专题读完</p>
          <h2>五个关于节气、节日和灯的故事</h2>
        </div>
        <a class="text-link" href="#/stories?category=culture">按“传统文化”分类翻 ${icon('arrowRight')}</a>
      </div>
      <div class="story-grid">
        ${ids.map((id) => storyCard(getStoryById(id))).join('')}
      </div>
    </section>
  `;
};

export const culturePage = {
  title: '传统文化专题',
  description: '小年的糖瓜与扫尘、除夕的十二只蛋饺、上灯夜的兔子灯，还有从大寒到雨水的四个节气：大班寒假的传统文化小专题，记录佳宜和家人怎样看、怎样做、怎样安全地参与。',
  render: () => `
    <div class="page page--culture">
      <section class="special-hero special-hero--culture">
        <div class="page-shell special-hero__inner">
          <div class="special-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>传统文化小专题</p>
            <h1>一颗糖瓜，一盘蛋饺，<br />一盏兔子灯。</h1>
            <p class="special-hero__lead">这个寒假，节日不是课本上的名词。它们是奶奶扫尘时举起的竹竿，是爸爸摊破的蛋皮，是太奶奶记忆里那盏只照得亮一圈的煤油灯，也是上灯夜递出去的那盏兔子灯。</p>
            <nav class="special-hero__nav" aria-label="专题内容">
              <a href="#xiaonian">小年</a>
              <a href="#chuxi">除夕</a>
              <a href="#shangdeng">上灯</a>
              <a href="#solar">节气</a>
            </nav>
            <a class="button button--primary" href="#/stories/5">从小年读起 ${icon('arrowRight')}</a>
          </div>
          <figure class="special-hero__image">
            <img src="${asset('images/scenes/craft-zhongqiu.webp')}" alt="夜里的阳台，佳宜提着一只纸做的兔子灯笼，月亮又圆又低，桌上摆着小碟的点心" width="1024" height="768" fetchpriority="high" />
            <figcaption>${icon('sparkle')} 一盏灯，一个年</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="special-intro">
          <p class="special-intro__lead">传统文化不一定在很远的地方。它可能在奶奶举着的竹竿上，在爸爸摊破又补好的蛋皮上，也在上灯夜一盏会走路的兔子灯里。</p>
          <p>这个专题把第 5、6、10 篇放在一起，也把第 2、3、4、8 篇串起来，记录大一班怎样过小年、除夕和上灯，也怎样跟着爷爷的小本子，从大寒一直走到雨水。每一件事都保留了小朋友能做的部分，也划清了必须由大人来做的边界。</p>
        </section>

        ${crafts.map((craft, index) => craftSection(craft, index)).join('')}
        ${solarSection()}
        ${relatedStories()}

        <aside class="special-note">
          <span class="special-note__icon">${icon('leaf')}</span>
          <div>
            <h2>我们怎样写“传统文化”</h2>
            <p>不把传统写成需要背诵的知识点，也不为了好看而省略安全边界。小朋友可以看、可以闻、可以数、可以问；灶台、滚水、油锅和灯笼里的火，由大人来。故事里的每一种味道，都来自真实的生活经验。</p>
          </div>
        </aside>
      </div>
    </div>
  `
};
