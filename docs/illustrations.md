# K3-WV 故事插图清单

10 篇寒假故事的插图已全部生成并接入：各篇 `cover.src` 指向 `images/stories/NN.webp`，原始 PNG 放在 `raw-images/generated/story-NN.png`。下面的画面说明、中文描述与英文提示词保留作为记录与重绘参考。

补图流程：

1. 按清单生成 PNG，放进 `raw-images/generated/`，命名为 `story-NN.png`。
2. 运行 `npm run images`，会输出 `public/images/stories/NN.webp`。
3. 确认 `src/data/stories/NN.js` 里的 `cover.src` 为 `'images/stories/NN.webp'`。
4. 运行 `npm run validate` 与 `npm run build`，检查封面、卡片与分享图。

统一风格：温暖的原创儿童绘本插画，柔和的冬日与春节光线，低饱和的雾蓝 / 暖白 / 中国红 / 姜黄 / 暖棕，人物形象与人物设定图一致（佳宜：齐肩黑发、黄色星星发卡，冬天穿红色小棉袄），画面中不出现任何文字、字母或水印。

## 一览表

| 篇 | 日期 | 标题 | 画面 |
| --- | --- | --- | --- |
| 01 | 2026-01-18 | 寒假是一只空罐子 | 寒假第一天的清晨，佳宜裹着被子趴在窗台边，玻璃上结着薄霜，豆豆趴在床脚，书桌上的计划单被晨光照亮 |
| 02 | 2026-01-20 | 大寒：挂在树上的冰花 | 大寒清晨的小花园，树枝上挂着一串冻着银杏叶和橙子片的透明冰花，佳宜、方嘉桐和张申浦仰头看着，呼出的白气在阳光里发亮 |
| 03 | 2026-01-29 | 第一场雪：一壶雪水茶 | 下雪的午后，佳宜在窗边写信，爷爷端着搪瓷小罐收雪，豆豆在雪地里弹起来，鼻尖上沾着一粒雪花 |
| 04 | 2026-02-04 | 立春：咬一口春天 | 立春正午的窗边，桌上摆着薄薄的春饼和一盘白萝卜片，佳宜皱着鼻子咬萝卜，爷爷笑着看她，窗外枝头有一点毛茸茸的芽苞 |
| 05 | 2026-02-11 | 小年：糖瓜粘住了牙 | 小年的厨房，奶奶把糖瓜摆在灶台边，佳宜捂着腮帮子，嘴巴被糖瓜粘住，眼睛瞪得圆圆的，窗边挂着绑在竹竿上的鸡毛掸子 |
| 06 | 2026-02-16 | 除夕：十二只蛋饺 | 除夕的厨房，蒸汽把窗玻璃糊成磨砂的，奶奶和爸爸在摊蛋皮包蛋饺，盘子里排着一圈金黄的小元宝，太奶奶坐在藤椅上笑 |
| 07 | 2026-02-17 | 初一：红包里的旧字 | 初一的早晨，佳宜穿红色盘扣小棉袄坐在床边，手里捧着一只红包和一张旧票子，太奶奶坐在旁边，银白头发在晨光里发亮 |
| 08 | 2026-02-18 | 雨水：去无锡看外婆 | 雨水时节的无锡老街，外婆撑着伞站在石桥头，佳宜跑过去抱住她，河面上雨丝细细的，远处的白墙黑瓦被雨洗得发亮 |
| 09 | 2026-02-24 | 初八：把年装进罐子 | 初八的傍晚，佳宜和爸爸蹲在阳台上举着手机录音，远处有一挂鞭炮的白烟，豆豆在旁边歪着头，奶奶在屋里听收音机 |
| 10 | 2026-03-01 | 上灯夜：一盏替别人亮的灯 | 上灯夜的老街灯会，佳宜提着爷爷扎的兔子灯，蹲下来把灯递给一个含泪的小男孩，杨依鹿的莲花灯和张申浦的剑灯在旁边亮着 |

## 逐篇说明

### 01 · 寒假是一只空罐子（2026-01-18）

- 画面：寒假第一天的清晨，佳宜裹着被子趴在窗台边，玻璃上结着薄霜，豆豆趴在床脚，书桌上的计划单被晨光照亮
- 描述：冬日清晨的儿童房。佳宜穿鹅黄色卫衣，齐肩黑发有些睡乱，黄色星星发卡放在枕边。她裹着被子趴在窗台边，向结了薄霜的玻璃哈气，哈出一小片透明。床脚下，泰迪狗豆豆蜷成一团，穿红毛衣。书桌上贴着一张手写计划单，用红笔勾了第一格，旁边有小小的爪印。窗外是结了霜的香樟树和淡青色的天。
- 建议尺寸：1024 × 768（4:3），输出 raw-images/generated/story-01.png

```text
Warm original children's picture-book illustration, soft gouache and colored-pencil texture, early winter morning in a cozy Chinese home bedroom. A 5-year-old Chinese girl, Joye (shoulder-length wavy black hair a little messy, small yellow star hairpin on the pillow, round face, big dark eyes), wrapped in a quilt, leans on the windowsill and breathes a small clear circle onto the frosty glass. On the floor by the bed, a small white curly teddy dog with orange patches wears a red knit sweater and curls up asleep. On the desk, a hand-written plan sheet with one red check mark. Outside: frosted camphor trees, pale blue dawn, thin winter haze. Quiet, tender mood, warm indoor light. No text, no letters, no words anywhere. 4:3 composition, high quality.
```

### 02 · 大寒：挂在树上的冰花（2026-01-20）

- 画面：大寒清晨的小花园，树枝上挂着一串冻着银杏叶和橙子片的透明冰花，佳宜、方嘉桐和张申浦仰头看着，呼出的白气在阳光里发亮
- 描述：大寒清晨的小区花园。树枝上垂着一根细绳，绳上挂着几只纸杯冻成的圆形冰片，冰里封着一片金黄的银杏叶和一片橙子，阳光穿过冰片，在地上投出淡淡的光斑。佳宜穿红色小棉袄、戴毛线帽和围巾，仰着头，眼睛发亮；方嘉桐穿绿色小外套，手里举着温度计；张申浦戴橙色帽子、跺着脚，鼻子冻得红红的。地上有薄霜，天空是干净的浅蓝。
- 建议尺寸：1024 × 768（4:3），输出 raw-images/generated/story-02.png

```text
Warm original children's picture-book illustration, soft gouache and colored-pencil texture, freezing winter morning in a small Chinese residential garden. On a bare branch hangs a string with several round discs of clear ice frozen inside paper cups, each ice disc holding a golden ginkgo leaf and a slice of orange; sunlight passes through the ice and casts pale bright spots on the frosty ground. A 5-year-old Chinese girl, Joye (red padded coat, knitted hat, scarf, yellow star hairpin), looks up with shining eyes. A boy in a green jacket holds a thermometer; another boy in an orange hat stomps his feet, nose red from cold, white breath visible. Bare camphor trees, thin frost, clean pale-blue sky. No text, no letters, no words anywhere. 4:3 composition, high quality.
```

### 03 · 第一场雪：一壶雪水茶（2026-01-29）

- 画面：下雪的午后，佳宜在窗边写信，爷爷端着搪瓷小罐收雪，豆豆在雪地里弹起来，鼻尖上沾着一粒雪花
- 描述：苏州老小区的雪天。天空是柔和的灰白色，屋顶和树枝积了一层新雪。佳宜穿红色小棉袄、戴毛线帽，趴在窗边的桌案上写信，纸上画着雪花和太阳。窗外的院子里，爷爷戴旧鸭舌帽、穿军绿色外套，正用小木勺把背阴处最上面一层干净雪舀进搪瓷罐。泰迪狗豆豆穿红毛衣，四脚腾空，鼻尖上沾着一粒雪。窗台上放着一只冒热气的紫砂壶和两只小茶杯。
- 建议尺寸：1024 × 768（4:3），输出 raw-images/generated/story-03.png

```text
Warm original children's picture-book illustration, soft gouache and colored-pencil texture, a snowy afternoon in an old Suzhou residential courtyard. Soft grey-white sky, fresh snow on rooftops and bare branches. Inside by the window, a 5-year-old Chinese girl, Joye (red padded coat, knitted hat, yellow star hairpin), lies on the desk writing a letter, the paper showing a drawn snowflake and a sun. Outside, an old Chinese grandpa (flat cap, army-green coat) uses a small wooden spoon to scoop the clean top layer of snow from a shaded corner into an enamel jar. A small white curly teddy dog with orange patches, wearing a red knit sweater, leaps into the air, one snowflake on its nose. On the windowsill, a clay teapot and two small cups with steam. Quiet, tender winter mood. No text, no letters, no words anywhere. 4:3 composition, high quality.
```

### 04 · 立春：咬一口春天（2026-02-04）

- 画面：立春正午的窗边，桌上摆着薄薄的春饼和一盘白萝卜片，佳宜皱着鼻子咬萝卜，爷爷笑着看她，窗外枝头有一点毛茸茸的芽苞
- 描述：立春正午的家中餐桌。桌上摆着一摞薄得透光的春饼、一盘切得薄薄的白萝卜片、一小盘豆芽和蛋皮丝。佳宜穿鹅黄色毛衣，手捏一片萝卜，皱着鼻子，眼睛里有一点被辣出来的泪光，表情又惊又笑。爷爷戴旧鸭舌帽，坐在对面，笑得眼睛都弯了，手里捏着短铅笔和节气小本子。窗外阳光明亮，香樟枝头有一个针尖大的芽苞，背景有一点浅浅的绿意。
- 建议尺寸：1024 × 768（4:3），输出 raw-images/generated/story-04.png

```text
Warm original children's picture-book illustration, soft gouache and colored-pencil texture, noon of the "Beginning of Spring" festival in a cozy Chinese home. On the wooden table: a stack of paper-thin spring pancakes, a plate of thin white radish slices, small dishes of bean sprouts and shredded omelette. A 5-year-old Chinese girl, Joye (pale-yellow sweater, yellow star hairpin), holds a radish slice, wrinkling her nose with tears of spiciness and a surprised smile. Across from her, an old Chinese grandpa (flat cap, army-green vest) laughs with crinkled eyes, holding a short pencil and a worn notebook. Bright winter sunlight through the window; on a camphor branch outside, a tiny fuzzy bud. No text, no letters, no words anywhere. 4:3 composition, high quality.
```

### 05 · 小年：糖瓜粘住了牙（2026-02-11）

- 画面：小年的厨房，奶奶把糖瓜摆在灶台边，佳宜捂着腮帮子，嘴巴被糖瓜粘住，眼睛瞪得圆圆的，窗边挂着绑在竹竿上的鸡毛掸子
- 描述：小年的家中厨房。灶台擦得干干净净，边上摆着一小碟圆圆的糖瓜，糖瓜外面裹着白芝麻。佳宜穿红色毛衣、围围裙，一只手捂着腮帮子，嘴巴微微张着，表情又惊又窘——糖瓜粘住了牙。奶奶穿藏蓝色开衫，站在旁边笑，手里拿着抹布。墙边靠着绑在长竹竿上的鸡毛掸子，窗台上有一点冬日的斜光。
- 建议尺寸：1024 × 768（4:3），输出 raw-images/generated/story-05.png

```text
Warm original children's picture-book illustration, soft gouache and colored-pencil texture, a tidy Chinese home kitchen on the Little New Year festival. The stove is wiped clean; beside it a small plate of round malt-sugar candies coated with white sesame seeds. A 5-year-old Chinese girl, Joye (red sweater, small apron, yellow star hairpin), holds her cheek with one hand, mouth slightly open, eyes wide in comic surprise because the candy stuck to her teeth. Her grandma (short grey hair, navy cardigan) stands beside her laughing, holding a cloth. A feather duster tied to a long bamboo pole leans against the wall. Soft winter afternoon light through the window. No text, no letters, no words anywhere. 4:3 composition, high quality.
```

### 06 · 除夕：十二只蛋饺（2026-02-16）

- 画面：除夕的厨房，蒸汽把窗玻璃糊成磨砂的，奶奶和爸爸在摊蛋皮包蛋饺，盘子里排着一圈金黄的小元宝，太奶奶坐在藤椅上笑
- 描述：除夕傍晚的家中厨房。窗玻璃被蒸汽糊成磨砂的，灯光暖暖地散开。灶台边，奶奶穿藏蓝色围裙，手拿长柄铁勺摊蛋皮；爸爸戴细框眼镜、系围裙，正用筷子把蛋皮合起来。盘子里排着一圈金黄的蛋饺，像小元宝。太奶奶穿深紫色棉袄，盖着小毯子坐在藤椅上，手里捧着一个旧铁盒，笑着看大家。佳宜穿红色盘扣小棉袄，站在小板凳上，认真地数数。
- 建议尺寸：1024 × 768（4:3），输出 raw-images/generated/story-06.png

```text
Warm original children's picture-book illustration, soft gouache and colored-pencil texture, New Year's Eve in a cozy Chinese home kitchen at dusk. The window is frosted with steam, warm lamp glow. Grandma (short grey hair, navy apron) holds a long-handled ladle over low fire making thin egg wrappers; Dad (thin round glasses, apron) folds them with chopsticks into golden dumplings. A plate holds a ring of golden egg dumplings like little ingots. Great-grandma (silver hair, deep purple padded coat, small blanket) sits in a rattan chair holding an old tin box, smiling. A 5-year-old Chinese girl, Joye (red padded coat with knot buttons, yellow star hairpin), stands on a small stool counting carefully. Steaming, festive, tender mood. No text, no letters, no words anywhere. 4:3 composition, high quality.
```

### 07 · 初一：红包里的旧字（2026-02-17）

- 画面：初一的早晨，佳宜穿红色盘扣小棉袄坐在床边，手里捧着一只红包和一张旧票子，太奶奶坐在旁边，银白头发在晨光里发亮
- 描述：大年初一的卧室，晨光温暖。佳宜穿红色盘扣小棉袄、辫梢系红头绳，坐在床边，双手捧着一张旧版五角纸币和一只拆开的红包，眼睛睁得圆圆的。太奶奶穿深紫色棉袄，坐在藤椅上，膝上盖小毯子，笑着看她。床头枕头边还放着另一只红包。窗外隐约可见红灯笼和贴着春联的门框，一点点鞭炮的红纸屑落在窗台上。
- 建议尺寸：1024 × 768（4:3），输出 raw-images/generated/story-07.png

```text
Warm original children's picture-book illustration, soft gouache and colored-pencil texture, New Year's morning in a cozy Chinese bedroom, warm sunlight. A 5-year-old Chinese girl, Joye (red padded coat with knot buttons, red hair ties, yellow star hairpin), sits on the bed holding a small red envelope and an old five-jiao banknote, eyes wide with curiosity. Great-grandma (silver hair combed neatly, deep purple padded coat, small blanket on her lap) sits in a rattan chair smiling at her. Another red envelope lies by the pillow. Through the window, red lanterns and spring couplets on door frames, tiny red firecracker paper scraps on the sill. Tender, festive mood. No text, no letters, no words anywhere. 4:3 composition, high quality.
```

### 08 · 雨水：去无锡看外婆（2026-02-18）

- 画面：雨水时节的无锡老街，外婆撑着伞站在石桥头，佳宜跑过去抱住她，河面上雨丝细细的，远处的白墙黑瓦被雨洗得发亮
- 描述：雨水时节的江南老街。细雨如丝，河面上有细细的圈。石桥边，外婆穿深蓝色棉袄、系围裙，撑一把旧伞站着，笑得眼睛弯弯。佳宜穿深色外套、围巾围到下巴，背着姜黄色小书包，跑过去抱住外婆的腰。白墙黑瓦被雨洗得发亮，屋檐下挂着一串红灯笼，一只水缸放在门口，水面接出一圈一圈的纹。
- 建议尺寸：1024 × 768（4:3），输出 raw-images/generated/story-08.png

```text
Warm original children's picture-book illustration, soft gouache and colored-pencil texture, a rainy "Yushui" day in an old Wuxi canal street. Fine silk-like rain, delicate circles on the river. At a stone bridge, a Chinese grandma (deep blue padded coat, apron, old umbrella) stands smiling; a 5-year-old girl, Joye (dark coat, scarf up to her chin, mustard-yellow backpack, yellow star hairpin), runs to hug her waist. Whitewashed walls and dark tiles gleam with rain, red lanterns under the eaves, a water jar by the door catching rings of rain. Gentle, moist, tender Jiangnan mood. No text, no letters, no words anywhere. 4:3 composition, high quality.
```

### 09 · 初八：把年装进罐子（2026-02-24）

- 画面：初八的傍晚，佳宜和爸爸蹲在阳台上举着手机录音，远处有一挂鞭炮的白烟，豆豆在旁边歪着头，奶奶在屋里听收音机
- 描述：初八傍晚的家中阳台。天色由蓝转橘，远处楼群间有一小挂鞭炮炸开的白色烟雾。爸爸穿浅蓝色连帽衫，蹲在阳台边，举着手机当录音杆；佳宜穿鹅黄色卫衣、披小棉坎肩，蹲在他旁边，耳朵凑向手机，表情专注。豆豆穿红毛衣，歪着头看他们。屋里透出暖黄的灯光，奶奶坐在客厅里，旁边的旧收音机亮着小灯。
- 建议尺寸：1024 × 768（4:3），输出 raw-images/generated/story-09.png

```text
Warm original children's picture-book illustration, soft gouache and colored-pencil texture, early evening on a Chinese apartment balcony. The sky fades from blue to orange; far between buildings, a small string of firecrackers bursts into white smoke. A dad (thin round glasses, light blue hoodie) squats by the balcony rail holding a phone like a microphone boom; a 5-year-old girl, Joye (pale-yellow sweater, small padded vest, yellow star hairpin), squats beside him, ear tilted toward the phone, focused. A small white curly teddy dog with orange patches in a red knit sweater tilts its head. Warm yellow light from the room behind; grandma sits inside near an old radio with a tiny glowing dial. Quiet, tender, slightly nostalgic mood. No text, no letters, no words anywhere. 4:3 composition, high quality.
```

### 10 · 上灯夜：一盏替别人亮的灯（2026-03-01）

- 画面：上灯夜的老街灯会，佳宜提着爷爷扎的兔子灯，蹲下来把灯递给一个含泪的小男孩，杨依鹿的莲花灯和张申浦的剑灯在旁边亮着
- 描述：上灯夜的老街灯会，夜色温暖。屋檐下挂满红灯笼，光在地上铺成一条暖暖的河。佳宜穿红色小棉袄、戴毛线帽，蹲下来，把手里那盏红纸兔子灯（底部有小轮子，肚里亮着电池小灯）递给一个三四岁的小男孩；小男孩眼里含着泪，双手伸向灯。旁边，杨依鹿提着一盏会开花的粉色莲花灯，张申浦举着一把不肯亮的剑灯，杜一菲抱着画本。人群在背景里模糊成一片暖色的影子。
- 建议尺寸：1024 × 768（4:3），输出 raw-images/generated/story-10.png

```text
Warm original children's picture-book illustration, soft gouache and colored-pencil texture, a Lantern Festival eve on an old Chinese street at night. Red lanterns hang under the eaves, their light pooling into a warm river on the stone pavement. A 5-year-old girl, Joye (red padded coat, knitted hat, yellow star hairpin), crouches and offers her red paper rabbit lantern (small wheels, a soft battery light glowing inside) to a tearful 3-year-old boy who reaches for it with both hands. Beside them, a girl holds a pink lotus lantern that seems to bloom, a boy in an orange cape holds a sword-shaped lantern that stays dark, and another girl hugs a sketchbook. The crowd blurs into warm silhouettes. Tender, luminous, festival mood. No text, no letters, no words anywhere. 4:3 composition, high quality.
```

