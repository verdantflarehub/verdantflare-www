const ringShot = (t) => ["ark", "00:42.8", t("穿过星门", "Through the ring")];

// The opening, screening, story and references always describe the same cut.
export const films = (t) => [
  {
    id: "memory",
    name: t("情感", "Memory"),
    time: "02:38",
    storyFrames: ["smile", "sharedSmile"],
    title: t("这一眼，|从未褪色。", "A glance|that never fades."),
    frames: ["snow", "paper", "print"],
    focus: "--x:69%;--y:18%;--small:60.5%",
    angles: [43.5, 61.7],
    alt: t(
      "雪夜里她独自撑伞，画纸和相片上是她的眉眼。",
      "Her eyes on paper, on film and under an umbrella in the snow.",
    ),
    story: t("这一眼，从未褪色。", "A glance that never fades."),
    intro: t(
      "画纸上的她，暗房里的她，和此刻站在伞下的她。",
      "The woman in the portrait, in the darkroom, and here beneath the umbrella.",
    ),
    prose: [
      t(
        "画一双眼睛，和画出她看你的样子，是两件事。",
        "Drawing her eyes is one thing. Capturing the way she looks at you is another.",
      ),
      t(
        "在青焰 Studio 里新建一部短片。先写下想留住的那一瞬：雪落在伞沿，她抬起眼，认出了眼前的人。",
        "Start a short film in VerdantFlare Studio. Write down the moment you want to keep: snow falls on the rim of an umbrella. She looks up and recognizes him.",
      ),
      t(
        "选一张老照片，作为她的人物参考。用青焰试出一幅画像，再试一张暗房里的相片。把它们并排放好，遮住发型和衣领。只凭眼神，还认得出她吗？",
        "Use an old photograph as a character reference. Try a drawing and a darkroom print in VerdantFlare. Put them side by side and cover her hair and collar. Do you still recognize her by her eyes alone?",
      ),
      t(
        "把画像、显影和雪夜排进分镜，先试拍最后一镜。一条是她笑着抬起眼。另一条，她先抬眼，停了片刻，才慢慢笑起来。",
        "Storyboard the portrait, the developing print and the snowy night. Try the last shot first. In one take, she looks up smiling. In another, she looks up, pauses, then slowly smiles.",
      ),
      t(
        "把喜欢的那一条接在相纸显出眉眼的瞬间。连起来看，给那个笑容留够时间，再锁定剪辑，交付成片。",
        "Cut from the instant her eyes appear on the print to the take you prefer. Watch them together. Give the smile time to unfold, then lock the edit and deliver the film.",
      ),
      t(
        "把老照片和选中的镜头一起留在项目里。下次再拍她，就从这一眼开始。",
        "Keep the old photograph and the chosen take in the project. Next time you film her, start with that glance.",
      ),
    ],
    shots: [
      ["paper", "00:55", t("双手捧着画纸上的人物肖像", "Hands holding a portrait drawn on paper")],
      ["print", "01:22.9", t("暗房的红光里，夹子提起一张刚显影的相片", "A fresh print lifted into the darkroom light")],
      [
        "smile",
        "02:21.4",
        t("雪夜的伞下，两个人相视而笑", "Two people smiling at each other under an umbrella in the snow"),
      ],
    ],
    world: t("一张照片，串起三场戏。", "One photograph, three scenes."),
    note: t(
      "从取景器到暗房，再到一整面照片墙。下次还要拍她，团队可以顺着角色和场景，找到当时选用的参考与版本。",
      "From viewfinder to darkroom to a wall of photographs. Keep the chosen reference and version linked to the character and scene for the next shot.",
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
    title: t("烟花散了，|梦还在飞。", "The sparks fade.|The dream flies on."),
    frames: ["helmet", "rim", "tower"],
    focus: "--x:94%;--y:35%;--small:71%",
    angles: [24.6, 85],
    alt: t(
      "孩子透过头盔望见浮岛，远处是星球的边缘和发射塔。",
      "A child looks out at floating islands, a planetary horizon and a launch tower.",
    ),
    story: t("一朵烟花，能飞多远？", "How far can a firework fly?"),
    intro: t(
      "江边的孩子许了个愿。他想到宇宙去看看。",
      "A boy makes a wish by the river. He wants to see the universe.",
    ),
    prose: [
      t(
        "第一次抬头，他看见了烟花。第二次呢？",
        "The first time he looks up, he sees fireworks. What about the second?",
      ),
      t(
        "在青焰 Studio 里，用孩子的愿望开始一部短片。让青焰把它写成分镜，先挑出两个画面，放在故事板的两头。",
        "Start a short film in VerdantFlare Studio with the boy’s wish. Ask VerdantFlare for a storyboard and choose two frames to anchor either end.",
      ),
      t(
        "第一镜，他在江边仰望夜空。最后一镜，他在飞船里抬起头，舷窗外，一座岛正从云海里浮起来。",
        "In the opening shot he looks up from the riverbank. In the last, he raises his eyes aboard a spaceship. Beyond the window, an island rises from the clouds.",
      ),
      t(
        "中间还缺一段路。对照江岸夜色和飞船引擎的参考图，挑一束青光。让它先在烟花里绽开，再在引擎里亮起，带飞船穿过星门。",
        "What connects them? Look at references for the river at night and the engines of the ship. Pick a shade of turquoise. Let it bloom in the fireworks, flare in the engines and carry the ship through a stargate.",
      ),
      t(
        "先试拍烟花和点火这两镜。在 Studio 里把它们接起来，前后挪几帧，直到那束光像是从江面一路飞进了太空。再补齐其他镜头，从头看一遍。",
        "Try just the firework and the ignition. Cut them together in Studio. Shift the cut a few frames until the same light seems to travel from the river into space. Fill in the other shots and watch from the start.",
      ),
      t(
        "如果第二次抬头已经回答了第一次，就可以定剪交片。把这版分镜和采用的镜头留在项目里，下一场戏，从窗外那座岛开始。",
        "When the second look answers the first, lock the cut and deliver. Keep this storyboard and your chosen shots in the project. The next scene begins on that island.",
      ),
    ],
    shots: [
      ["boy", "00:19.2", t("夜色中，江边的孩子仰起头许愿", "A boy looks up by the river at night")],
      ["spark", "00:24.5", t("一朵青色烟花在夜空绽开", "A turquoise firework blooms in the sky")],
      [
        "window",
        "00:49.7",
        t("飞船舷窗外浮着一座岛，孩子抬眼望向窗外", "The boy gazes at a floating island through the ship’s window"),
      ],
    ],
    world: t("从江岸到浮岛，沿着光走。", "Follow the light beyond Earth."),
    note: t(
      "江岸有万家灯火，飞船穿过一座巨大的环，群山浮在空中。把三处场景的光线、尺度和飞船造型留作参考，下一镜就知道这艘船要驶向哪里。",
      "City lights line the river. A ship slips through a vast ring toward mountains in the sky. Keep the lighting, scale and ship design together for the next leg of the journey.",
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
    title: t("下一拍，|我们一起。", "The next beat.|Together."),
    frames: ["pop", "glow", "spot"],
    focus: "--x:66%;--y:20%;--small:60.5%",
    angles: [50, 60.6],
    alt: t(
      "红发成员戴着金色星形发饰，在青绿色舞台灯光中转头。",
      "A red-haired performer with a golden star hairpin turns under teal stage lights.",
    ),
    story: t("下一拍，我们一起。", "The next beat. Together."),
    intro: t("她停下了。镜子里，队友们还在等她。", "She stops. In the mirror, her friends are still waiting for her."),
    prose: [
      t(
        "鼓点响了。要不要再等一拍，才让她们登台？",
        "The beat drops. Should we wait one more beat before they take the stage?",
      ),
      t(
        "在青焰 Studio 里，用一段获授权的音乐开始这支 MV。听到副歌时，记下你想让六个人一起迈出第一步的地方。",
        "Start a music video in VerdantFlare Studio with a track you have permission to use. Listen for the chorus. Mark the moment you want all six to step forward together.",
      ),
      t(
        "把队员的造型和排练动作作为参考，顺着音乐排分镜。主歌里，她跳了一遍又一遍，终于停下来。她抬头看镜子，身后的五个人还在。",
        "Use their looks and rehearsal moves as references. Storyboard to the music. In the verse, she repeats a move until she finally stops. She looks in the mirror. The other five are still there.",
      ),
      t(
        "先试拍镜前的近景和舞台的全景。选一条能看清她眼神的近景，再挑一条六个人起步完整的全景。",
        "Try a close-up at the mirror and a wide shot on stage. Choose one take where you can read her expression and another that captures all six taking their first step.",
      ),
      t(
        "同一段音乐，在 Studio 里剪两版。第一版，鼓点一响，切到舞台。第二版，鼓点响了，镜头还留在镜子前。多出来的这一拍，刚好够她看一眼队友。",
        "Make two cuts in Studio with the same track. In the first, cut to the stage on the beat. In the second, stay at the mirror. One extra beat gives her time to glance at her friends.",
      ),
      t(
        "带着音乐回看两版，选好登台的那一刻，核对音画后定剪交片。音源和两版剪辑都留在项目里。以后剪预告，还能听见这一拍的差别。",
        "Watch both with the music. Choose the entrance, check sync, lock the cut and deliver. Keep the track and both edits in the project. When you cut a trailer, you can still hear the difference one beat makes.",
      ),
    ],
    shots: [
      ["mirror", "00:18.7", t("练习室里，她望向镜中的自己", "She looks at herself in the rehearsal room mirror")],
      [
        "pop",
        "00:39.93",
        t("红发成员带着金色星形发饰，在舞台上转过头", "A red-haired performer wearing a gold star turns on stage"),
      ],
      ["stage", "01:04.7", t("六位成员穿着白色演出服一起登台", "All six performers on stage in white")],
    ],
    world: t("舞台换了，还是她们。", "New stage. Same six."),
    note: t(
      "白色演出服换成六种颜色，灯阵变成漫天的气泡。把每个人的造型、服装和舞台版本放在一起，下一场换景，仍能认出每一位。",
      "White costumes give way to six colors. Bubbles replace the spotlights. Keep each performer’s look, wardrobe and stage references together as the scene changes.",
    ),
    refs: [
      ["dance", "00:34.7", t("白色演出服", "In white")],
      ["bubble", "00:52.65", t("透明气泡", "Bubbles")],
      ["idolCover", "00:55", t("彩色舞台", "In color")],
    ],
  },
];

export const marketCopy = (t) => ({
  memory: [
    t("留住这一眼，|从哪儿开始？", "What does it take|to keep a glance?"),
    t(
      "选一个能画出神情的模型，在应用里对照画像和照片，再用分镜技能安排她抬眼的时刻。",
      "Choose a model for her expression, compare the portrait and photo in an app, and use a storyboarding skill to time her glance.",
    ),
  ],
  cosmos: [
    t("从一朵烟花，|到一座浮岛。", "From a firework|to a floating island."),
    t(
      "用模型探索浮岛的光影，在应用里拼接江岸与星空，再用分镜技能推敲转场。",
      "Explore the island’s light with a model, bring river and sky together in an app, and plan the transition with a storyboarding skill.",
    ),
  ],
  idol: [
    t("六个人，|同一个节拍。", "Six performers.|One beat."),
    t(
      "用模型试舞台造型，在应用里对齐排练与演出，再用剪辑技能打磨副歌的第一拍。",
      "Try stage looks with a model, align rehearsal and performance in an app, and refine the first beat with an editing skill.",
    ),
  ],
});

export const systemCopy = (t) => ({
  memory: {
    shot: ["desk", "01:52", t("创作者的工作台", "At the editing desk")],
    title: t("回到创作者的桌前。", "Back at the creator’s desk."),
  },
  cosmos: {
    shot: ringShot(t),
    title: t("从江岸到星门，|一起看这次转场。", "Review the cut|from river to stargate."),
  },
  idol: {
    shot: ["idolFlare", "01:09.1", t("青焰点亮", "The flame lights up")],
    title: t("哪一拍登台，|一起看两版。", "Two cuts.|One entrance."),
  },
});

export const markets = (t) => [
  ["models", t("模型市场", "Models"), "/api/models"],
  ["apps", t("应用市场", "Apps"), "/market"],
  ["skills", t("技能市场", "Skills"), "/skills"],
];
