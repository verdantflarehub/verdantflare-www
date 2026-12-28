const ringShot = (t) => ["ark", "00:42.8", t("穿过星门", "Through the ring")];

// The opening, screening, story and references always describe the same cut.
export const films = (t) => [
  {
    id: "memory",
    name: t("情感", "Memory"),
    time: "02:38",
    storyFrames: ["smile", "sharedSmile"],
    title: t("记录方式在变|记录生活的心不变", "The medium changes|The heart stays"),
    frames: ["snow", "paper", "print"],
    focus: "--x:69%;--y:18%;--small:60.5%",
    angles: [43.5, 61.7],
    alt: t(
      "雪夜里她独自撑伞，画纸和相片上是她的眉眼。",
      "Her eyes on paper, on film and under an umbrella in the snow.",
    ),
    story: t("晚半秒|从未褪色", "Half a second|Forever vivid"),
    intro: t(
      "画纸上的她，暗房里渐渐显影的她。雪落在伞沿，这一次，她也抬眼望向了他。",
      "He drew her on paper, then watched her appear in the darkroom. As snow settles on the umbrella, she looks up at him, too.",
    ),
    prose: [
      t("画过千百张脸|只想再见到她", "A thousand faces|Only one is hers"),
      t(
        "她一笑，眼尾就弯出一道很浅的线。画纸上只消一笔。拍伞下那场戏，青焰 Studio 里给她留的那张旧照，恰好拍到了这一笔。",
        "When she smiles, a fine line curves at the corner of her eye. A single pencil stroke. For the scene under the umbrella, her reference photo in VerdantFlare Studio catches that very line.",
      ),
      t("她一抬眼就笑，像是知道他会来。", "She looks up and smiles at once. Almost as if she knew he’d be there."),
      t("可他们已经很多年没见了。", "It’s been years since they last met."),
      t(
        "给青焰 AI 导演的那句戏，改成了「她认出了他，还有点不敢信」。",
        "A new note for the AI director: “She knows that face. She can’t quite believe it’s him.”",
      ),
      t(
        "在 Studio 里，两条表演可以挨着看。这一条，她的目光在他脸上停了半秒，嘴角才慢慢扬起来。",
        "Watch both takes together in Studio. In this one, her eyes linger on his face for half a second before the smile begins.",
      ),
    ],
    shots: [
      ["pencil", "00:47", t("落笔", "The first stroke")],
      ["paper", "00:55", t("双手捧着画纸上的人物肖像", "Hands holding a portrait drawn on paper")],
      ["lamplight", "01:00", t("灯下抬眼", "Looking up in lamplight")],
      ["ginkgo", "01:11", t("银杏下回眸", "A glance under the ginkgo")],
      ["print", "01:22.9", t("暗房的红光里，夹子提起一张刚显影的相片", "A fresh print lifted into the darkroom light")],
      [
        "smile",
        "02:21.4",
        t("雪夜的伞下，两个人相视而笑", "Two people smiling at each other under an umbrella in the snow"),
      ],
    ],
    world: t("故事结束了|她还在", "The story ends|She stays"),
    note: t(
      "下一场戏，或许是个晴天。那把伞可以收起来了。青焰的数字世界里，还留着她的侧脸、那件黑大衣和这场雪。",
      "The next scene might be a sunny one. She can put the umbrella away. Her profile, her black coat and this snowfall are still there in your Digital World.",
    ),
    refs: [
      ["finder", "01:12", t("取景器", "Viewfinder")],
      ["darkroom", "01:22", t("暗房", "Darkroom")],
      ["wall", "01:30", t("照片墙", "Photo wall")],
    ],
  },
  {
    id: "cosmos",
    name: t("科幻", "Sci-Fi"),
    time: "01:10",
    storyFrames: ["window", "valleyFlight"],
    title: t("青焰星火|造梦无垠宇宙", "One spark|Endless worlds"),
    frames: ["helmet", "rim", "tower"],
    focus: "--x:94%;--y:35%;--small:71%",
    angles: [24.6, 85],
    alt: t(
      "孩子透过头盔望见浮岛，远处是星球的边缘和发射塔。",
      "A child looks out at floating islands, a planetary horizon and a launch tower.",
    ),
    story: t("烟花还没落|引擎亮了", "A firework blooms|An engine flares"),
    intro: t(
      "江边的孩子，对着一朵烟花许了个愿。他想去宇宙看看。再一次抬头，舷窗外，群山正漂浮在云海之上。",
      "By the river, a boy wishes on a firework. He wants to see the universe. When he looks up again, mountains float above the clouds outside his porthole.",
    ),
    prose: [
      t("一朵烟花|能飞多远", "How far can|a firework fly"),
      t(
        "「他想去宇宙看看。」写给青焰 AI 导演的故事，只有这一句也行。摊开分镜，开场落在江边，孩子正仰头等一朵烟花。",
        "“He wants to see the universe.” That’s enough to give the AI director in VerdantFlare. The storyboard opens by a river, with a boy looking up and waiting for a firework.",
      ),
      t("江边离太空有多远？", "How far is it from the riverbank to outer space?"),
      t("在剪辑台上，只有一帧。", "In the edit, one frame."),
      t(
        "烟花开到最亮的时候，切到飞船的引擎。那一点青色还在，孩子仰着的脸也没动，江面已经换成了星海。",
        "Cut from the firework at its brightest to the engine catching light. The same glint of green. The same upturned face. Beyond it, a sea of stars.",
      ),
      t(
        "青焰 Studio 里，切点往后挪几帧，火星就落回了江里。还是趁它亮着，送孩子走吧。",
        "A few frames later in VerdantFlare Studio, the spark falls back into the river. Better let him go while it’s still alight.",
      ),
    ],
    shots: [
      ["boy", "00:19.2", t("夜色中，江边的孩子仰起头许愿", "A boy looks up by the river at night")],
      ["lift", "00:23", t("升空", "Liftoff")],
      ["spark", "00:24.5", t("一朵青色烟花在夜空绽开", "A turquoise firework blooms in the sky")],
      ["engine", "00:32", t("引擎点亮", "Ignition")],
      ["visor", "00:35", t("头盔里", "Behind the visor")],
      [
        "window",
        "00:49.7",
        t("飞船舷窗外浮着一座岛，孩子抬眼望向窗外", "The boy gazes at a floating island through the ship’s window"),
      ],
    ],
    world: t("舷窗外的岛|还没去过", "An island in sight|Still to explore"),
    note: t(
      "孩子只隔着舷窗看了它一眼。青焰的数字世界里，浮岛、飞船和来时的星门都能留作下一部的场景参考。这回，想带他上岛走走。",
      "The boy only glimpsed it through the window. Keep the island, ship and gate as references in your Digital World. Next time, he could get out and explore.",
    ),
    refs: [
      ["river", "00:15.5", t("江岸", "The river")],
      ringShot(t),
      ["island", "00:46.8", t("浮岛", "Floating islands")],
    ],
  },
  {
    id: "idol",
    name: t("虚拟偶像", "Virtual Idols"),
    time: "01:22",
    storyFrames: ["mirror", "rehearsal"],
    title: t("青焰万象|帧帧高光", "Every frame|A moment to shine"),
    frames: ["pop", "glow", "spot"],
    focus: "--x:66%;--y:20%;--small:60.5%",
    angles: [50, 60.6],
    alt: t(
      "红发成员戴着金色星形发饰，在青绿色舞台灯光中转头。",
      "A red-haired performer with a golden star hairpin turns under teal stage lights.",
    ),
    story: t("快一拍看见舞台|慢一拍看见彼此", "A beat for the stage|A beat for us"),
    intro: t(
      "音乐没有停，她却停了下来。抬头望向镜子，身后的五个人，都在等她。",
      "The music plays on, but she stops. When she looks up at the mirror, all five of them are waiting for her.",
    ),
    prose: [
      t("让舞台|等她一拍", "The stage can wait|One more beat"),
      t(
        "副歌到了，分镜上画的是灯火通明的舞台。青焰 Studio 里，还有一格画的是练习室。换上这一格，同一首歌，听起来忽然安静了。",
        "The chorus comes in on a stage full of lights. But there’s another panel in VerdantFlare Studio: the rehearsal room. Cut to that instead and the same music feels quieter.",
      ),
      t("鼓点一落，六个人齐齐亮相。干净，漂亮。", "The downbeat hits and all six are on stage. A clean entrance."),
      t("可我惦记着练习室里那面镜子。", "I keep thinking about the mirror in the rehearsal room."),
      t(
        "那一拍不切，她就有时间抬头。镜子里，身后五个人谁也没催她。",
        "Hold the shot for that beat and she has time to look up. The five behind her are waiting. Nobody hurries her.",
      ),
      t(
        "两版都留在青焰 Studio 里。听着同一段副歌，我还是舍不得剪掉她们等她的那一拍。",
        "Both cuts are in VerdantFlare Studio. Every time I play that chorus, I still want to keep the beat they spend waiting for her.",
      ),
    ],
    shots: [
      ["formation", "00:17.4", t("镜墙前", "At the rehearsal mirror")],
      ["mirror", "00:18.7", t("练习室里，她望向镜中的自己", "She looks at herself in the rehearsal room mirror")],
      ["spotlights", "00:31", t("开场灯", "Opening lights")],
      [
        "pop",
        "00:39.93",
        t("红发成员带着金色星形发饰，在舞台上转过头", "A red-haired performer wearing a gold star turns on stage"),
      ],
      ["turn", "01:03", t("回头的半拍", "Half a beat to turn")],
      ["stage", "01:04.7", t("六位成员穿着白色演出服一起登台", "All six performers on stage in white")],
    ],
    world: t("换了舞台|还认得出她", "A different stage|The same girl"),
    note: t(
      "红发，星形发卡，回头时略慢的那一下。青焰的数字世界里，可以给六个人各留一份造型和表演参考。下支 MV，她换了发色，转身还是老样子。",
      "Red hair, a star clip, that slight delay before she turns. Save a look and a performance reference for each member in your Digital World. Next time her hair may change. You’ll know her by the turn.",
    ),
    refs: [
      ["dance", "00:34.7", t("白色演出服", "In white")],
      ["bubble", "00:52.65", t("透明气泡", "Bubbles")],
      ["idolCover", "00:55", t("彩色舞台", "In color")],
    ],
  },
  {
    id: "wuxia",
    name: t("武侠", "Wuxia"),
    time: "01:18",
    storyFrames: ["wuxiaDuel", "wuxiaStrike"],
    title: t("青焰江湖|一梦山河", "A world of blades|A dream of rivers"),
    frames: ["wuxiaCover", "wuxiaMan", "wuxiaFlower"],
    focus: "--x:17%;--y:39%;--small:46%",
    angles: [54, 46],
    alt: t(
      "白衣女子凌空而起，衣袖在山谷的光里舒展开来。",
      "A swordswoman leaps into a shaft of light, her white sleeves unfurling.",
    ),
    story: t("换一个机位|接住这一剑", "A new angle|The same strike"),
    intro: t(
      "他一掌分开巨浪，她一剑惊动竹林。等到桃花开了，他穿过细雨，手里只握着一把伞。",
      "His palm parts the waves. Her blade stirs the bamboo. When the peach trees bloom, he walks through the rain carrying only a paper umbrella.",
    ),
    prose: [
      t("竹林里|隔着几步", "How far apart|in the bamboo"),
      t(
        "白衣在左，对手在右。剑尖离他还有多远，观众心里有数。青焰的 AI 导演画分镜时，竹林这张全景就是尺子。",
        "White robes on the left, her opponent on the right. We can tell just how far her blade has to travel. A wide shot gives the AI director a scale for the storyboard.",
      ),
      t("这一剑有多快，得看接剑的人。", "For a sense of how fast her blade moves, watch the man facing it."),
      t(
        "金轮亮早了，像是两个人商量好的。晚一点，剑尖就穿过去了。",
        "If the disc lights up too soon, the fight looks rehearsed. Too late and the blade is already through.",
      ),
      t(
        "把两张分镜在青焰 Studio 里挨着摆。剑尖从画面右边消失，目光还追着它。下一镜，金轮恰好挡在那儿。",
        "Put the two panels side by side in Studio. The blade slips out of frame to the right. Your eye is still following it when the disc gets in the way.",
      ),
      t("这一挡有了分量，出剑的人也就厉害了。", "When the block takes effort, you feel the force of her strike."),
    ],
    shots: [
      ["bandage", "00:32", t("掌心的白布", "White cloth across a palm")],
      ["wuxiaDuel", "00:34.5", t("竹林对峙，白衣女子向右出剑", "The swordswoman strikes to the right")],
      ["wuxiaStrike", "00:39.13", t("青色剑阵与金轮隔空相对", "Jade blades face golden discs")],
      ["discs", "00:40", t("金轮之前", "Before the golden discs")],
      ["wuxiaImpact", "00:41.3", t("剑尖撞上金轮", "The blades meet the disc")],
      ["settle", "00:46", t("收势", "As the dust settles")],
    ],
    world: t("人走远了|江湖还在", "The heroes leave|The world stays"),
    note: t(
      "下回路过那座桥，桃花大概已经谢了。青焰的数字世界里，桥的模样、竹径的走向都有旧图可查。换个季节，还是他们走过的那条路。",
      "The peach blossoms may be gone next time. Your Digital World keeps references for the bridge and the bend in the bamboo path. A different season, the same way home.",
    ),
    refs: [
      ["wuxiaPair", "00:18.4", t("云海并肩", "Above the clouds")],
      ["wuxiaBamboo", "00:54.6", t("竹径伞影", "A walk in the rain")],
      ["wuxiaValley", "00:47.43", t("桃花谷与石桥", "The stone bridge in blossom")],
    ],
  },
];

export const marketCopy = (t) => ({
  wuxia: [
    t("一招一式|各有行家", "A craft behind|every move"),
    t(
      "不妨换个拍法。竹叶从中间断开，剑已经入鞘。要拍这样的快剑，倒想请教剪辑师，出剑那一瞬能不能省掉。",
      "Imagine a bamboo leaf splitting in two. The sword is already sheathed. A question for the editor: could we leave out the stroke itself?",
    ),
  ],
  memory: [
    t("寥寥几笔|就认得出她", "A few lines|Enough to know her"),
    t(
      "铅笔没画完的地方，纸还是白的。挑人像模型时，倒想看看哪一个肯把这点空白留下。",
      "Where the pencil stopped, the paper is still white. The portrait model worth finding is the one that knows to leave it that way.",
    ),
  ],
  cosmos: [
    t("下一站|岛上见", "Next stop|The island"),
    t(
      "远远望去，那座岛只有巴掌大。孩子踩上去，脚下是石头，还是草地？这次来应用市场，想找个能搭出岛上第一条小路的工具。",
      "From the ship, the island fits in his palm. Under his feet, is it stone or grass? The app market is a place to look for tools to build his first path across the island.",
    ),
  ],
  idol: [
    t("六个人转身|镜头跟着她", "Six dancers turn|We follow one"),
    t(
      "假如只有四拍，够她从队尾走到前排，够不够镜头绕到她面前？在技能市场里，想找个懂走位、也懂运镜的搭档。",
      "Four beats might be enough for her to reach the front. Can the camera get there too? Look in the skills market for a hand with staging and camera movement.",
    ),
  ],
});

export const systemCopy = (t) => ({
  wuxia: {
    shot: ["wuxiaPalm", "00:26.57", t("迎浪出掌", "A palm strike against the waves")],
    title: t("只改这一掌|不必重拍整场", "Refine one move|Keep the scene"),
    lead: t(
      "少了几帧，只看见海分开了。多留几帧，才看清海也回了他一掌。原片在团队的 Station 上，这一镜，随时可以在本地重剪。",
      "Cut a few frames early and the sea simply parts. Hold it and the sea strikes back. With the original on your team’s Station, you can recut this shot locally.",
    ),
  },
  memory: {
    shot: ["desk", "01:52", t("创作者的工作台", "At the editing desk")],
    title: t("有些记忆|值得一间暗房", "Your memories|Your darkroom"),
    lead: t(
      "家里的老照片，想拍进电影，却舍不得交给陌生人。把青焰装在自己的工作站，照片和工程就能留在本地。用到云端模型时，发哪张，由你选。",
      "You’d love to put a family photo in a film. You’d rather keep the original close. Run VerdantFlare on your own Station. You choose what to send to a cloud model.",
    ),
  },
  cosmos: {
    shot: ringShot(t),
    title: t("星门有多大|拿飞船比一比", "How big is a gate|Fly a ship past it"),
    lead: t(
      "飞船掠过星门，像一粒尘埃。这个远景可以借云端模型来试。前后怎么接、飞船在画面里留多久，团队在自己的 Station 上就能反复剪。",
      "The ship is a speck against the gate. A cloud model can help try out that wide shot. Back on the team’s Station, the cut will tell you how long to hold it.",
    ),
  },
  idol: {
    shot: ["idolFlare", "01:09.1", t("青焰点亮", "The flame lights up")],
    title: t("散场以后|还有一支预告片", "After the show|A new cut"),
    lead: t(
      "做预告片，最想找的偏偏是正片里剪掉的那一眼。原始素材和工程留在团队的 Station 上，调出那条镜头，还能在本地另剪一版。",
      "The glance you cut from the music video might open the trailer. With the footage and project on your team’s Station, you can make a new cut locally.",
    ),
  },
});

export const markets = (t) => [
  ["models", t("模型市场", "Models"), "/api/models"],
  ["apps", t("应用市场", "Apps"), "/market"],
  ["skills", t("技能市场", "Skills"), "/skills"],
];
