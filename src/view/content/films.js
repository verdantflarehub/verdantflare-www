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
        "在青焰 Studio，一张旧照片，就可以成为一个角色的起点。从铅笔勾勒的肖像，到雪夜里细微的神情，让每一次创作，都有同一个她作为参考。",
        "In VerdantFlare Studio, an old photo can be your first character reference. Use it for a pencil portrait, then for the faintest change in her expression on a snowy night.",
      ),
      t(
        "告诉青焰，你想拍一场久别重逢。",
        "Tell VerdantFlare you want to film two people meeting again after years apart.",
      ),
      t(
        "AI 导演从故事出发，安排人物、场景和分镜。你可以先看看她在画纸上的模样，再决定雪夜里的光线和镜头距离。",
        "The AI director works out the characters, settings and storyboard. See her on paper first. Then decide how the light should fall that night and how close the camera should be.",
      ),
      t(
        "到了重逢的那一刻，试两种表演。一种是她抬眼便笑了。另一种，是她先认出了眼前的人，停了一下，才慢慢笑起来。",
        "Try two takes. In one, she smiles as she looks up. In the other, she recognizes him, pauses, then slowly begins to smile.",
      ),
      t(
        "把两条镜头放回故事里，选择真正打动你的那一条。青焰帮你完成创作，而那半秒钟，由你决定。",
        "Watch both in the cut and choose the one that moves you. VerdantFlare helps you make the film. That half second is yours to decide.",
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
    world: t("故事结束了|她还在", "The story ends|She stays"),
    note: t(
      "把选定的人物形象、服装、场景与镜头，收藏进青焰的数字世界。多年以后，当你想为她续写一个故事，依然可以找到当初的模样。",
      "Keep the character, wardrobe, sets and shots you chose in your Digital World. Years later, when you write her next story, you can find her just as she was.",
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
    story: t("先拍好一束光|再造一座宇宙", "Film a spark|Build a universe"),
    intro: t(
      "江边的孩子，对着一朵烟花许了个愿。他想去宇宙看看。再一次抬头，舷窗外，群山正漂浮在云海之上。",
      "By the river, a boy wishes on a firework. He wants to see the universe. When he looks up again, mountains float above the clouds outside his porthole.",
    ),
    prose: [
      t("给青焰一句话|给想象一个宇宙", "One sentence|A whole universe"),
      t(
        "「让一朵烟花，带着孩子飞向宇宙。」在青焰 Studio，AI 导演从这句话出发，构思故事、设计分镜，组织角色、场景与镜头，让想象逐渐有了电影的模样。",
        "“Let a firework carry a child into space.” In VerdantFlare Studio, the AI director turns that line into a story and a storyboard, planning the characters, settings and shots.",
      ),
      t(
        "一部科幻电影，可以从两个镜头开始。第一个镜头，烟花在江面上空绽放。第二个镜头，飞船的引擎被点亮。",
        "A science fiction film can begin with two shots. In the first, a firework blooms above the river. In the second, the ship’s engines ignite.",
      ),
      t(
        "青焰围绕你的创意，组织分镜、摄影、光影与剪辑工作，先试出这两个画面之间的可能。",
        "VerdantFlare brings storyboarding, camera work, lighting and editing together to explore how those shots might connect.",
      ),
      t(
        "让烟花的青色延续到引擎，让孩子仰望的视线穿过星门。",
        "Carry the turquoise glow of the firework into the engines. Follow the boy’s gaze through the stargate.",
      ),
      t(
        "在 Studio 里回看、调整，直到这次转场真正成立，再继续拍摄后面的旅程。你负责想象远方，青焰陪你一步步抵达。",
        "Review and adjust the cut in Studio until it feels right, then shoot the rest of the journey. You imagine the destination. VerdantFlare helps you get there, shot by shot.",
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
    world: t("创造一个世界|不只为一部电影", "One world|More than one film"),
    note: t(
      "飞船的轮廓、星门的尺度、浮岛上的晨光，都可以成为数字世界的一部分。当下一段故事开始，你已经拥有了一座可以继续探索的宇宙。",
      "Keep the silhouette of the ship, the scale of the stargate and the morning light on the island in your Digital World. Your next story already has a universe to explore.",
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
      t("一支 MV|可以有无数次排练", "One music video|Endless rehearsals"),
      t(
        "在青焰 Studio，从一段音乐开始。为每位成员设计形象，围绕旋律编排镜头，用不同的表演和剪辑版本，寻找属于她们的舞台。",
        "Start with a track in VerdantFlare Studio. Design each performer’s look, plan shots around the melody, and try different takes and cuts until the stage feels like theirs.",
      ),
      t("同一段副歌，同一组镜头，试着剪出两个版本。", "Take the same chorus and the same footage. Try two cuts."),
      t(
        "第一版，鼓点响起，六个人同时登台。第二版，让镜头在练习室里多停留一拍。她终于从镜子里，看见了身后的队友。",
        "In the first, all six step onstage as the beat drops. In the second, stay in the rehearsal room one beat longer. In the mirror, she finally sees her friends behind her.",
      ),
      t(
        "在青焰 Studio，保留两版剪辑，带着音乐反复回看。调整一个切点，替换一段表演，已经满意的部分依然可以沿用。",
        "Keep both cuts in VerdantFlare Studio and watch them back with the music. Move a cut or swap a take without losing the parts you love.",
      ),
      t(
        "当你找到最动人的节奏，这支 MV 才真正属于她们。",
        "When you find the rhythm that moves you, the video is truly theirs.",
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
    world: t("舞台会变|她们会一直成长", "New stages|Room to grow"),
    note: t(
      "每一位成员，都可以拥有自己的形象、造型与表演参考。从第一支 MV 到下一场演出，让每一次创作，都为这支虚拟组合留下更多积累。",
      "Keep a record of each performer’s look, wardrobe and moves. From the first video to the next show, every production adds to the group’s Digital World.",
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
      t("一场交锋|从两个人的站位开始", "Before the duel|Set the stage"),
      t(
        "在青焰 Studio，先为这场戏选定一张全景。白衣在左，赤膊的对手在右。把它交给 AI 导演作参考，再拆出起剑、迎掌和收势的分镜。",
        "Start in VerdantFlare Studio with a wide shot. The swordswoman stands on the left, her opponent on the right. Give the AI director that frame to plan the thrust, the block and the retreat.",
      ),
      t(
        "剑尖刚出画，下一镜的掌心该出现在哪里？",
        "The blade leaves the frame. Where should the open palm appear in the next shot?",
      ),
      t(
        "在 Studio 里把两张分镜并排看。沿着剑尖的去向，给对手留出接招的位置。",
        "Compare the two frames in Studio. Follow the line of the blade and leave room for the other fighter to meet it.",
      ),
      t(
        "试剪一次。先让观众看清两人的距离，再切近景，让青色剑光撞上金轮。",
        "Try a cut. Hold the wide shot long enough to read the distance between them. Cut close as the jade blades hit the golden disc.",
      ),
      t(
        "若这一招接得不顺，就回到起初的全景，只重做接招那一镜。把两版放回同一场戏里，让眼睛替你选。",
        "If the motion breaks, go back to the wide reference and redo just the block. Watch both cuts in the scene and choose the one that flows.",
      ),
    ],
    shots: [
      ["wuxiaDuel", "00:34.5", t("竹林对峙，白衣女子向右出剑", "The swordswoman strikes to the right")],
      ["wuxiaStrike", "00:39.13", t("青色剑阵与金轮隔空相对", "Jade blades face golden discs")],
      ["wuxiaImpact", "00:41.3", t("剑尖撞上金轮", "The blades meet the disc")],
    ],
    world: t("人走远了|江湖还在", "The heroes leave|The world stays"),
    note: t(
      "把云海里的山脊、雨中的竹径和桃花谷收进青焰的数字世界。下一回故人重逢，团队还能找到当年那座桥，换个季节，再拍一次。",
      "Save the ridge, the bamboo path and the valley in your Digital World. When the two meet again, your team can return to the same bridge and film it in a different season.",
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
      "为剑光挑一个视觉模型，为交锋选一款剪辑应用，再看看分镜和动作设计的技能。下一场比武，你想先试哪一招？",
      "Explore visual models for the gleam of a blade, editing apps for the duel and skills for staging the action. Which move will you try first?",
    ),
  ],
  memory: [
    t("为心中的她|找到合适的表达", "Portray her as|you remember her"),
    t(
      "探索擅长人物表现的模型、丰富细节的创作应用，以及讲述人物故事的专业技能。从一张画像开始，走进她的世界。",
      "Explore portrait models, apps for the finer details and skills for telling a character’s story. Start with a portrait and step into her world.",
    ),
  ],
  cosmos: [
    t("为想象|组建一支剧组", "Build a crew|for your vision"),
    t(
      "从生成奇景的模型，到构建场景的专业应用，再到导演与分镜技能。在青焰，寻找实现下一个世界所需要的能力。",
      "Find models for extraordinary vistas, apps for building sets, and skills for directing and storyboarding. Explore what it takes to make your next world.",
    ),
  ],
  idol: [
    t("下一次登台|会是什么模样", "The next show|A new look"),
    t(
      "探索新的视觉模型、音乐与视频制作应用，以及表演、舞台和剪辑技能。让每一次登台，都有新的可能。",
      "Discover visual models, music and video apps, and skills for performance, stage design and editing. Give every show a fresh possibility.",
    ),
  ],
});

export const systemCopy = (t) => ({
  wuxia: {
    shot: ["wuxiaWave", "00:27.5", t("一掌分开巨浪", "The waves part")],
    title: t("只改这一掌|不必重拍整场", "Refine one move|Keep the scene"),
    lead: t(
      "在团队的 Station 上保留原片和工程。想让浪墙晚一瞬再分开，就在本地试剪这一镜。回到青焰 Studio，对照前后两版，看掌风和浪花在哪一刻相遇。",
      "Keep the footage and project on your team’s Station. Try a local edit that holds the wave a moment longer. Compare the cuts in VerdantFlare Studio to see when the strike should meet the water.",
    ),
  },
  memory: {
    shot: ["desk", "01:52", t("创作者的工作台", "At the editing desk")],
    title: t("有些记忆|值得一间暗房", "Your memories|Your darkroom"),
    lead: t(
      "青焰可以部署在你自己的工作站上。珍贵的照片、创作素材与项目工程，由你和团队保管。需要借助云端的能力时，也由你决定哪些内容可以分享。",
      "Run VerdantFlare on your own Station. You and your team keep the photographs, footage and project files. When you use a cloud model, you choose what to share.",
    ),
  },
  cosmos: {
    shot: ringShot(t),
    title: t("想象没有边界|创作自有选择", "Imagine freely|Make it your way"),
    lead: t(
      "在自己的工作站上制作和试剪，按需借助云端模型探索更广阔的画面。青焰将创作工具、模型与项目组织在一起，让团队根据每个镜头的需要，选择合适的制作方式。",
      "Make a rough cut on your own Station. Call on cloud models for a wider view. VerdantFlare brings tools, models and projects together so your team can choose how to make each shot.",
    ),
  },
  idol: {
    shot: ["idolFlare", "01:09.1", t("青焰点亮", "The flame lights up")],
    title: t("这一场演出|还可以再好一点", "A great show|A finer cut"),
    lead: t(
      "在团队自己的工作站上，重新剪辑、调整节奏、尝试新的版本。原始素材和已完成的作品依然保留。下一次制作预告片、特别版或新的演出，都可以从已有的成果继续。",
      "Recut the show, change the pace and try new versions on your team’s Station. Keep the footage and finished cuts for the next trailer, special edition or performance.",
    ),
  },
});

export const markets = (t) => [
  ["models", t("模型市场", "Models"), "/api/models"],
  ["apps", t("应用市场", "Apps"), "/market"],
  ["skills", t("技能市场", "Skills"), "/skills"],
];
