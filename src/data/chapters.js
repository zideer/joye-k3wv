export const chapters = [
  {
    id: 1,
    title: '冷得发甜',
    range: '01—05',
    storyIds: [1, 2, 3, 4, 5],
    dateRange: '1 月 — 2 月',
    theme: '大寒、第一场雪、立春和一个小年',
    intro:
      '寒假的第一天早上，闹钟没响，身子先醒了——被子外面的空气凉得像一块薄荷糖，被子里却是暖的，暖得让人想再赖一小会儿。这个冬天把冷攒到了极处：大寒那天，滴水成冰，一根绳子上的冰片被太阳一照，亮得像一串没人吹的玻璃哨子；后来下了第一场雪，雪水煮出来的茶，喝一口，舌头尖上都开出了小花；再后来，立春了，风忽然软下来，萝卜咬在嘴里，脆生生地响。冷到最深的地方，甜就藏不住了，像糖瓜，像糖葫芦，像奶奶说的那句“过了小年就是年”。',
    cover: 'images/scenes/frost-window.webp',
    alt: '清晨的窗户上结满冰花，佳宜裹着被子趴在窗台边，用指尖在冰花间哈出一小片透明的圆',
    color: '#5C7A94',
    soft: '#E9F0F6'
  },
  {
    id: 2,
    title: '灯笼亮起来',
    range: '06—10',
    storyIds: [6, 7, 8, 9, 10],
    dateRange: '2 月 — 3 月',
    theme: '除夕、初一、雨水和上灯夜',
    intro:
      '腊月廿九，街上的红灯笼一盏接一盏地亮起来，像有人沿着街道撒了一把会发光的红豆。除夕的厨房里，蒸汽把窗玻璃糊成了磨砂的，十二只蛋饺在盘子里排成一圈金黄的小元宝；初一的门一开，拜年的人带着一身冷气进来，也带着一身喜气；雨水那天，无锡的雨细得像在空气里飘；上灯夜，灯会里的兔子灯跳着走，照亮了一只迷路的小鞋子。年就是这样：一盏灯点起来，另一盏灯跟上来，一直亮到开学的门口。',
    cover: 'images/chapters/chapter-5.webp',
    alt: '夜晚的老街，一串串红灯笼从屋檐下垂下来，佳宜牵着一盏兔子灯走在灯笼的光里，呵出的白气也被映成了暖红色',
    color: '#A84A3E',
    soft: '#FAE7E2'
  }
];

export const getChapter = (id) => chapters.find((chapter) => chapter.id === Number(id));

export const getChapterOfStory = (storyId) =>
  chapters.find((chapter) => chapter.storyIds.includes(Number(storyId)));
