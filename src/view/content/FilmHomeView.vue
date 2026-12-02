<script setup>
import { computed } from "vue";
import { hubHref } from "../../config/external";
import "./film-home.css";

const props = defineProps({ locale: { type: String, default: "zh" } });
const en = computed(() => props.locale === "en");
const label = (zh, english) => en.value ? english : zh;

const pains = [
  ["工具", "账号与文件散在各处", "不同工具的输入、格式和运行环境需要反复适配。", "Tools", "Accounts and files are scattered", "Inputs, formats, and environments vary between tools."],
  ["制作", "可用镜头要逐条筛选", "反复生成增加时间和费用；按实际采用素材衡量投入。", "Production", "Every usable shot needs review", "Repeated generations cost time and money; measure work by what is actually used."],
  ["连续性", "人物与空间容易变化", "门窗、树位、造型和道具都需跨镜核对。", "Continuity", "Characters and spaces can drift", "Sets, costumes, props, and character details need checking across shots."],
  ["协作", "意见与版本难交接", "多人制作时，谁采用哪版、为什么修改必须说得清。", "Collaboration", "Feedback and versions get lost", "Teams need to know which version was selected and why it changed."],
  ["复用", "项目结束不该从零开始", "成片之外，还应保存参考、工程、来源与制作方法。", "Reuse", "Don't restart from zero", "Keep references, source projects, provenance, and methods alongside the film."],
  ["目标", "把一次制作变成长期积累", "作品交付出去，制作依据与可用资产留给团队。", "Goal", "Turn one production into lasting value", "Deliver the work and keep its evidence and reusable assets with the team."],
];
const steps = [
  ["目标与参考", "确定内容、风格和交付要求。", "Goals and references", "Set content, style, and delivery requirements."],
  ["工具执行", "按权限连接画面、声音和三维工具。", "Tool execution", "Connect visual, audio, and 3D tools with the right permissions."],
  ["人工审核", "看候选，指出具体偏差。", "Human review", "Review candidates and pinpoint what needs to change."],
  ["采用版本", "记录选择、返修与工程。", "Selected version", "Record selections, revisions, and source work."],
  ["作品交付", "成片与依据一并整理。", "Delivery", "Organize the final film with its production context."],
];
const markets = [
  { image: "usecase-script-video.webp", title: ["模型市场", "Model Market"], kicker: "MODEL MARKET", text: ["按任务查看公开模型资料。已开放的体验与 API 权限在 Hub 确认，不因目录展示就视为可调用。", "Browse published model information by task. Confirm enabled experiences and API access in Hub; a listing does not grant access."], cta: ["查看模型", "View models"], href: hubHref("/api/models", { entry: "home-models" }), alt: ["模型市场场景示意：创作者查看视频画面", "Illustrative model-market scene: a creator reviewing video frames"] },
  { image: "usecase-previz-room.webp", title: ["应用市场", "App Market"], kicker: "APP MARKET", text: ["了解应用用途、版本和适用环境。Hub 展示资料，不提供应用在线试用；安装与运行由 Studio 和 Station 承接。", "Explore app uses, versions, and environments. Hub lists apps without online trials; Studio and Station handle installation and runtime."], cta: ["查看应用", "View apps"], href: hubHref("/market", { entry: "home-apps" }), alt: ["应用市场场景示意：影视预演空间", "Illustrative app-market scene: a film previs room"] },
  { image: "usecase-ad-storyboard.webp", title: ["技能市场", "Skill Market"], kicker: "SKILL MARKET", text: ["在 Hub 浏览能力组合与单技能资料。可浏览不代表可下载、已安装或桌面智能体已加载。", "Browse skill bundles and individual skill details in Hub. Browsing does not imply download, installation, or loading in the desktop agent."], cta: ["查看技能", "View skills"], href: hubHref("/skills", { entry: "home-skills" }), alt: ["技能市场场景示意：创作者整理分镜参考", "Illustrative skill-market scene: a creator arranging storyboard references"] },
];
</script>

<template>
  <main id="home" class="film-home">
    <section class="film-hero" aria-labelledby="hero-title">
      <div class="film-wrap film-hero-grid">
        <div>
          <p class="film-eyebrow">VerdantFlare · Film AI OS</p>
          <h1 id="hero-title" v-if="!en">做得出好内容，<br />也留得住资产。</h1>
          <h1 id="hero-title" v-else>Make great work.<br />Keep what matters.</h1>
          <p class="film-lead"><strong>{{ label('青焰是面向影视与持续内容制作团队的创作操作系统。', 'VerdantFlare is a creative operating system for film and ongoing content teams.') }}</strong>{{ label('从创意、镜头到声画交付，Studio 组织项目与成果，Station 连接工具并运行适用任务；创作者负责审核与采用，参考、工程和版本留在团队。', 'From ideas and shots to picture and sound delivery, Studio organizes projects and outcomes while Station connects tools and runs suitable tasks. Creators review and select the work; references, source files, and versions stay with the team.') }}</p>
          <div class="film-actions"><a class="film-button primary" href="#how">{{ label('了解创作流程', 'Explore the workflow') }} <span aria-hidden="true">→</span></a><a class="film-button" href="#markets">{{ label('浏览三类市场', 'Browse the three markets') }}</a></div>
          <p class="film-note">{{ label('可按项目部署在客户控制的环境；外部模型按需接入，能力与服务范围按配置确认。', 'Deploy in a customer-controlled environment where applicable; external models can be connected as needed. Capabilities and service scope depend on the configuration.') }}</p>
        </div>
        <figure class="film-hero-photo"><img src="/assets/usecase-ad-storyboard.webp" :alt="label('创作者整理分镜的场景示意', 'Illustrative scene of a creator arranging a storyboard')" /><figcaption>{{ label('创作场景示意 · 非客户成片', 'Illustrative scene · not a customer production') }}</figcaption></figure>
      </div>
    </section>

    <section id="why" class="film-section" aria-labelledby="film-why-title"><div class="film-wrap"><div class="film-section-head"><p class="film-eyebrow">01 / {{ label('制作现状', 'The production challenge') }}</p><h2 id="film-why-title" v-if="!en">生成片段只是开始。<br />作品还要完成、修改和交接。</h2><h2 id="film-why-title" v-else>Generating a clip is only the beginning.<br />A production must be finished, revised, and handed off.</h2><p>{{ label('从文案、画面到声音与剪辑，团队要在不同工具之间搬运素材，反复生成、核对镜头衔接，再把意见交给下一位制作人。', 'From scripts and pictures to sound and editing, teams move material between tools, regenerate candidates, check continuity, and pass feedback to the next creator.') }}</p></div><div class="film-grid film-pains"><article v-for="(pain, i) in pains" :key="i" class="film-card"><span class="film-number">{{ i < 5 ? `0${i + 1}` : label('目标', 'GOAL') }} / {{ label(pain[0], pain[3]) }}</span><h3>{{ label(pain[1], pain[4]) }}</h3><p>{{ label(pain[2], pain[5]) }}</p></article></div></div></section>

    <section id="how" class="film-section film-deep" aria-labelledby="film-how-title"><div class="film-wrap"><div class="film-section-head"><p class="film-eyebrow">02 / {{ label('创作方式', 'How creation works') }}</p><h2 id="film-how-title" v-if="!en">创作者定方向，<br />系统把工具和过程接起来。</h2><h2 id="film-how-title" v-else>Creators set the direction.<br />The system connects tools and process.</h2><p>{{ label('明确目标与参考后，智能体组织适用工具执行；每个关键结果由创作者审核，保留采用版本与修改依据。', 'After defining goals and references, the agent organizes suitable tools. Creators review each key result and keep selected versions and the reasons for changes.') }}</p></div><div class="film-flow"><article v-for="(step, i) in steps" :key="i" class="film-step"><span>0{{ i + 1 }}</span><h3>{{ label(step[0], step[2]) }}</h3><p>{{ label(step[1], step[3]) }}</p></article></div></div></section>

    <section id="assets" class="film-section" aria-labelledby="film-assets-title"><div class="film-wrap"><div class="film-section-head"><p class="film-eyebrow">03 / {{ label('数字世界', 'Digital world') }}</p><h2 id="film-assets-title">{{ label('成果留得住，复用有依据。', 'Keep your work. Reuse it with context.') }}</h2><p>{{ label('人物、场景、声音、镜头和作品不止是一组下载文件。项目保存参考、工程、采用版本与来源；下次使用前仍要核对授权、依赖与效果。', 'Characters, scenes, sounds, shots, and finished works are more than downloads. Projects keep references, source work, selected versions, and provenance. Before reuse, check rights, dependencies, and results.') }}</p></div><div class="film-case"><img src="/assets/usecase-previz-room.webp" :alt="label('三维场景概念示意，非实际客户案例', 'Illustrative 3D scene, not a customer case')" loading="lazy" /><div><h3>{{ label('从一个项目，接续下一次创作。', 'Carry one project into the next.') }}</h3><p>{{ label('沿用人物造型、场景机位或声音参考时，保留所用版本和修改记录。已有固定版本与来源记录基础；跨项目完整复用依应用与目标环境逐项验证。', 'When reusing a character look, camera position, or sound reference, retain the chosen version and change history. Foundations for fixed versions and provenance exist; full cross-project reuse depends on each app and environment.') }}</p><div class="film-pills"><span v-for="item in (en ? ['Characters & looks','Scenes & cameras','Sound & music','Shots & projects'] : ['人物与造型','场景与机位','声音与音乐','镜头与工程'])" :key="item">{{ item }}</span></div><p class="film-fact">{{ label('示意图不是客户成片。资料可读取或入库，不自动获得商业使用授权。', 'The illustration is not a customer production. Reading or storing material does not grant commercial rights.') }}</p></div></div></div></section>

    <section id="system" class="film-section" aria-labelledby="film-system-title"><div class="film-wrap"><div class="film-section-head"><p class="film-eyebrow">04 / Film AI OS</p><h2 id="film-system-title">{{ label('创作与执行，各有位置。', 'Creation and execution each have a place.') }}</h2><p>{{ label('Studio 帮团队组织制作和成果；Station 在关联设备与环境中连接模型、应用和资源。具体安装、并发、数据范围与交付配置逐项确认。', 'Studio helps teams organize production and outcomes. Station connects models, apps, and resources in an associated environment. Installation, concurrency, data boundaries, and delivery configuration are confirmed case by case.') }}</p></div><div class="film-systems"><article class="film-card"><span class="film-number">{{ label('创作与成果管理', 'CREATION & OUTCOMES') }}</span><h3>Studio</h3><p>{{ label('进入项目、整理角色与场景、管理参考和候选、选择采用版本、保留审核与交付材料。数字世界承载可复用资产的管理方向。', 'Enter projects, organize characters and scenes, manage references and candidates, select versions, and retain review and delivery material. The digital world is the direction for reusable asset management.') }}</p></article><article class="film-card"><span class="film-number">{{ label('执行与运行管理', 'EXECUTION & RUNTIME') }}</span><h3>Station</h3><p>{{ label('在客户关联的运行环境中接入工具和适用模型，管理任务、实例、资源与内容存储；不等于运行 Studio 的个人电脑。', 'Connect tools and suitable models in the customer-associated runtime; manage tasks, instances, resources, and content storage. Station is not necessarily the PC running Studio.') }}</p></article></div><p class="film-fact">{{ label('客户控制环境中的适用任务可以本地运行；外部模型调用仍可能发送输入并产生额外费用。全景能力包含研发完善项，不等于每项均已交付。', 'Suitable tasks can run locally in a customer-controlled environment. Calls to external models may send inputs and incur additional costs. The full vision includes capabilities still in development; not every part has been delivered.') }}</p></div></section>

    <section id="markets" class="film-section" aria-labelledby="film-market-title"><div class="film-wrap"><div class="film-section-head"><p class="film-eyebrow">05 / {{ label('公开目录', 'Public catalogs') }}</p><h2 id="film-market-title">{{ label('发现能力，再确认你的使用方式。', 'Discover capabilities. Confirm how you can use them.') }}</h2><p>{{ label('模型、应用与技能各有自己的使用方式。目录资料不等于调用权限、安装状态或桌面智能体已加载。', 'Models, apps, and skills each have different uses. A catalog listing is not API access, installation, or proof that a desktop agent has loaded a skill.') }}</p></div><div class="film-grid film-markets"><article v-for="market in markets" :key="market.kicker" class="film-card film-market-card"><img :src="`/assets/${market.image}`" :alt="label(...market.alt)" loading="lazy" /><span class="film-number">{{ market.kicker }} · {{ label('场景示意', 'Illustration') }}</span><h3>{{ label(...market.title) }}</h3><p>{{ label(...market.text) }}</p><a :href="market.href">{{ label(...market.cta) }} <span aria-hidden="true">→</span></a></article></div></div></section>

    <section class="film-section film-last"><div class="film-wrap"><div class="film-cta"><div><p class="film-eyebrow">{{ label('下一次创作', 'Your next production') }}</p><h2>{{ label('从当前项目出发，建立团队自己的制作能力。', 'Build your team’s production capability from this project onward.') }}</h2><p>{{ label('一起确认内容目标、工具配置、资产与数据边界。', 'Let’s define your content goals, tool configuration, assets, and data boundaries together.') }}</p></div><a class="film-button primary" href="mailto:hello@verdantflarehub.com?subject=Film%20AI%20OS%20%E5%92%A8%E8%AF%A2">{{ label('联系青焰团队', 'Contact VerdantFlare') }} <span aria-hidden="true">→</span></a></div></div></section>
  </main>
</template>
