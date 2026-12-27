export const pages = (t) => ({
  "solution-enterprise": {
    title: t("项目在手里，|算力按需选。", "Your project.|Your choice of compute."),
    lead: t(
      "在 Studio 管理项目，在关联的 Station 上运行工具。",
      "Manage projects in Studio. Run tools on your linked Station.",
    ),
    feature: {
      label: t("咨询部署", "Plan deployment"),
      href: "/contact",
      image: "stage",
      alt: t("《虚拟偶像篇》六位成员站上同一个舞台", "Six performers share the stage in Virtual Idols"),
    },
    rows: [
      [
        t("自己的环境", "Your environment"),
        t(
          "团队管理项目和版本。先确认 Station 的硬件、存储和应用兼容性，再决定哪些工作在本地完成。",
          "Your team manages projects and versions. Check hardware, storage and app compatibility before choosing which tasks to run locally.",
        ),
      ],
      [
        t("外部模型", "External models"),
        t(
          "部分模型需要把选定的输入发送到外部服务。调用前，确认素材授权、发送范围与费用。",
          "Some models send selected inputs to an external service. Check rights, data scope and fees before use.",
        ),
      ],
    ],
  },
  "solution-creator": {
    title: t("留住这一版。|接着拍下一镜。", "Keep this take.|Build on it."),
    lead: t(
      "《情感篇》里，一整面照片墙，留下了她不同时候的模样。",
      "In Memory, a wall of photographs holds portraits of her across the years.",
    ),
    feature: {
      label: t("浏览应用目录", "Browse apps"),
      href: "/apps",
      image: "wall",
      alt: t("她站在一整面老照片前", "She stands before a wall of photographs"),
    },
    shots: [
      ["paper", t("画纸上 · 她的眉眼", "On paper · Her eyes")],
      ["print", t("暗房里 · 照片显影", "In the darkroom · A face emerges")],
      ["smile", t("雪夜里 · 相视一笑", "In the snow · A shared smile")],
    ],
    rows: [
      [
        t("选好参考", "Choose a reference"),
        t(
          "把选中的相片和最初的画像一起留在项目里。拍到雪夜那一场，还能对照她回头时的神情。",
          "Keep the chosen print and the original portrait in the project. When you frame the snowy night, look back at her expression as she turned.",
        ),
      ],
      [
        t("确认环境", "Check your tools"),
        t(
          "去 Hub 看应用资料，再用 Studio 查看关联 Station 能否安装和运行。",
          "Read the listing in Hub. Check installation and runtime support on the connected Station in Studio.",
        ),
      ],
    ],
  },
  "solution-video": {
    title: t("从江边，|望到宇宙。", "From the river|to the stars."),
    lead: t(
      "《科幻篇》里，孩子抬头看烟花。再看见他时，舷窗外已是漂浮的群山。",
      "In Sci-Fi, a child looks up at fireworks. When we see him again, mountains drift past his spaceship window.",
    ),
    feature: {
      label: t("查看模型能力", "Explore models"),
      href: "/models",
      image: "helmet",
      alt: t("戴头盔的孩子望向舷窗外的浮岛", "A child in a helmet looks out at floating islands"),
    },
    shots: [
      ["river", t("01　江面上，烟花散开", "01　Fireworks over the river")],
      ["ark", t("02　飞船穿过星门", "02　Through the ring gate")],
    ],
    rows: [
      [
        t("景别", "Framing"),
        t(
          "远景里，烟花照亮整条江。切到近处，才看清孩子望向夜空的眼睛。",
          "In the wide shot, fireworks light up the river. A close-up reveals the child looking up.",
        ),
      ],
      [
        t("切点", "The cut"),
        t(
          "烟花亮起，飞船启航。隔着两个世界，孩子的目光把这场戏连了起来。",
          "A firework flares. A ship takes off. The child’s gaze connects the two worlds.",
        ),
        "#compare",
        t("对照 A / B", "Compare A / B"),
      ],
    ],
  },
  contact: {
    title: t("聊聊你的制作需求。", "Tell us about your project."),
    lead: t(
      "告诉我们你想制作什么、现有的设备，以及哪些素材需要留在团队环境里。",
      "Tell us what you want to make, the hardware you have and which assets need to stay with your team.",
    ),

    rows: [],
  },
  pricing: {
    title: t("制作费用，分开看。", "Separate usage from deployment."),
    lead: t(
      "模型按实际调用计费，团队部署按具体环境咨询。",
      "Model costs depend on usage. Deployment depends on your environment.",
    ),

    rows: [
      [
        t("模型调用", "Model usage"),
        t(
          "先看模型的公开报价和单位。实际可用范围、余额和结算以 Hub 为准。未公布报价不代表免费。",
          "Check listed prices and units. Confirm availability, balance and actual charges in Hub. Missing prices do not mean free access.",
        ),
        "/models",
        t("查看模型目录", "Model catalog"),
      ],
      [
        t("团队部署", "Team deployment"),
        t(
          "说明预计工作量、现有设备与存储需求，团队会据此讨论实施范围。",
          "Share the workload, hardware and storage requirements to discuss scope.",
        ),
        "/contact",
        t("咨询部署", "Contact us"),
      ],
    ],
  },
  docs: {
    title: t("你想先做什么？", "What would you like to do?"),
    lead: t("从这里找到入口。具体操作在对应的产品里完成。", "Start here, then continue in the right product."),

    rows: [
      [
        t("调用模型", "Call a model"),
        t("在 Hub 确认模型、密钥和用量。", "Check models, keys and usage in Hub."),
        "/developers#steps",
        t("查看接入步骤", "See API steps"),
      ],
      [
        t("使用应用", "Use an app"),
        t("用 Studio 管理应用，在关联的 Station 上运行。", "Manage apps in Studio and run them on a linked Station."),
        "/apps",
        t("浏览应用目录", "Browse apps"),
      ],
      [
        t("管理作品", "Manage work"),
        t("保留选中的版本和参考来源。", "Keep the chosen take and its source."),
        "/#assets",
        t("了解资产复用", "Reuse assets"),
      ],
    ],
  },
  developers: {
    title: t("把模型接入你的工具。", "Connect a model to your tools."),
    lead: t(
      "先确认模型可用，再用自己的 API Key 发起请求。",
      "Check model access before making a request with your API key.",
    ),

    rows: [
      [
        t("01　选模型", "01　Model"),
        t(
          "在 Hub 核对模型 ID、接口类型、组织可用范围与报价。",
          "Confirm the model ID, interface, organization access and rates in Hub.",
        ),
      ],
      [
        t("02　配密钥", "02　Key"),
        t(
          "在当前组织的 API 密钥页创建可用的 Key，只开放需要的模型。密钥保存在服务端。",
          "Create a key for the required models in your current Hub organization. Store it server-side.",
        ),
      ],
      [
        t("03　看示例", "03　Example"),
        t(
          "在 Hub「调用示例」选择模型和语言，复制示例到自己的环境。运行真实请求可能产生费用。",
          "In Hub examples, choose the model and language. Copy the example to your environment. Running it may incur charges.",
        ),
      ],
      [
        t("04　查用量", "04　Usage"),
        t(
          "回到 Hub 的任务与日志、用量页面，核对请求结果和消耗。",
          "Check request results and usage in Hub logs and usage reports.",
        ),
        "/pricing",
        t("费用说明", "Pricing"),
      ],
    ],
  },
});
