// The opening, screening, story and references always describe the same cut.
export const films = (t) => [
  {
    id: "memory",
    name: t("情感篇", "Memory"),
    time: "02:38",
    title: t("这一眼，|从未褪色。", "A glance|that never fades."),
    frames: ["snow", "paper", "print"],
    focus: "--x:69%;--y:18%;--small:60.5%",
    angles: [43.5, 61.7],
    alt: t(
      "雪夜里她独自撑伞，画纸和相片上是她的眉眼。",
      "Her eyes on paper, on film and under an umbrella in the snow.",
    ),
    story: t("画中人，镜中人，眼前人。", "On paper, on film, before his eyes."),
    text: t(
      "「画纸会泛黄，照片会褪色。我想留住她看我的那一眼。」",
      "“Paper yellows. Photographs fade. I want to hold on to the way she looked at me.”",
    ),
    end: t(
      "在青焰 Studio 里，用老照片作参考，把画像、暗房和雪夜排成分镜。试拍几版伞下对望的镜头，选出记忆里的那个笑容。",
      "In VerdantFlare Studio, use an old photo to storyboard the portrait, the darkroom and a reunion in the snow. Try a few takes under the umbrella. Which smile feels most like the one you remember?",
    ),
    shots: [
      ["paper", "00:55", t("画中人", "Her portrait")],
      ["print", "01:22.9", t("镜中人", "In the darkroom")],
      ["smile", "02:21.4", t("眼前人", "Under one umbrella")],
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
    name: t("科幻篇", "Sci-Fi"),
    time: "01:10",
    title: t("烟花散了，|梦还在飞。", "The sparks fade.|The dream flies on."),
    frames: ["helmet", "rim", "tower"],
    focus: "--x:94%;--y:35%;--small:71%",
    angles: [24.6, 85],
    alt: t(
      "孩子透过头盔望见浮岛，远处是星球的边缘和发射塔。",
      "A child looks out at floating islands, a planetary horizon and a launch tower.",
    ),
    story: t("一朵烟花，能飞多远？", "How far can a firework fly?"),
    text: t(
      "「江边的孩子想去宇宙看看。能不能让一朵烟花送他去？」",
      "“A boy by the river wants to see the universe. Could a firework take him there?”",
    ),
    end: t(
      "让青焰帮你试拍两个镜头：烟花绽放，飞船点火。在 Studio 里把它们接起来，前后挪几帧。在哪一刻切过去，两束光最像同一束？",
      "Ask VerdantFlare for two shots: a firework bursting and a spaceship igniting. Cut them together in Studio. Shift the cut a few frames. When do the two flashes feel like one?",
    ),
    shots: [
      ["boy", "00:19.2", t("江边的心愿", "A wish by the river")],
      ["spark", "00:24.5", t("升空的光", "A burst of light")],
      ["window", "00:49.7", t("舷窗前的孩子", "At the window")],
    ],
    world: t("从江岸到浮岛，沿着光走。", "Follow the light beyond Earth."),
    note: t(
      "江岸有万家灯火，飞船穿过一座巨大的环，群山浮在空中。把三处场景的光线、尺度和飞船造型留作参考，下一镜就知道这艘船要驶向哪里。",
      "City lights line the river. A ship slips through a vast ring toward mountains in the sky. Keep the lighting, scale and ship design together for the next leg of the journey.",
    ),
    refs: [
      ["river", "00:15.5", t("江岸", "The river")],
      ["ark", "00:42.8", t("穿过星门", "Through the ring")],
      ["island", "00:46.8", t("浮岛", "Floating islands")],
    ],
  },
  {
    id: "idol",
    name: t("虚拟偶像篇", "Virtual Idols"),
    time: "01:22",
    title: t("下一拍，|我们一起。", "The next beat.|Together."),
    frames: ["pop", "glow", "spot"],
    focus: "--x:66%;--y:20%;--small:60.5%",
    angles: [50, 60.6],
    alt: t(
      "红发成员戴着金色星形发饰，在青绿色舞台灯光中转头。",
      "A red-haired performer with a golden star hairpin turns under teal stage lights.",
    ),
    story: t("她抬起头，镜子里还有她们。", "She looks up. They’re still there."),
    text: t(
      "「她快要放弃了。一抬头，镜子里的队友还在等她。」",
      "“She’s ready to give up. Then she looks in the mirror. Her friends are still there, waiting for her.”",
    ),
    end: t(
      "在青焰 Studio 里，用同一段音乐试剪两版。一版在鼓点响起时切到六人登台，另一版让她多看队友一拍。听着音乐回看，你更想留下哪一版？",
      "Try two cuts to the same music in VerdantFlare Studio. On the drumbeat, cut to all six on stage. Or linger on her reflection for one more beat. Play both back. Which would you keep?",
    ),
    shots: [
      ["cast", "00:10.6", t("又一遍", "One more time")],
      ["mirror", "00:18.7", t("抬头看镜子", "A glance in the mirror")],
      ["stage", "01:04.7", t("六个人的舞台", "All six on stage")],
    ],
    world: t("舞台换了，还是她们。", "New stage. Same six."),
    note: t(
      "白色演出服换成六种颜色，灯阵变成漫天的气泡。把每个人的造型、服装和舞台版本放在一起，下一场换景，仍能认出每一位。",
      "White costumes give way to six colors. Bubbles replace the spotlights. Keep each performer’s look, wardrobe and stage references together as the scene changes.",
    ),
    refs: [
      ["dance", "00:34.5", t("白色演出服", "In white")],
      ["bubble", "00:52.65", t("透明气泡", "Bubbles")],
      ["idolCover", "00:55", t("彩色舞台", "In color")],
    ],
  },
];

export const markets = (t) => [
  [
    "models",
    t("模型市场", "Model market"),
    t("为文字、画面和视频选模型。", "Find models for images, video or text."),
    t("查看模型", "View models"),
    "island",
    t("《科幻篇》环形星门与浮岛", "A ring gate above floating islands in Sci-Fi"),
  ],
  [
    "apps",
    t("应用市场", "App market"),
    t("了解制作工具和运行要求。", "Explore production tools and their requirements."),
    t("查看应用", "View apps"),
    "finder",
    t("《情感篇》相机取景器里的身影", "A figure in the camera viewfinder in Memory"),
  ],
  [
    "skills",
    t("技能市场", "Skill market"),
    t("为具体的创作任务找技能。", "See which skills can help at each step."),
    t("查看技能", "View skills"),
    "dance",
    t("《虚拟偶像篇》六人齐舞", "Six performers dancing in Virtual Idols"),
  ],
];
