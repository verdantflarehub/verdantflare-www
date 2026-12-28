# VerdantFlare WWW

VerdantFlare 的公开官网，部署于 `www.verdantflare.ai`。WWW 面向未登录访客、潜在客户和开发者，负责品牌介绍、公开能力发现、公开文档与咨询转化；登录后的业务操作统一进入 VerdantFlare Hub。

## 1. 产品边界

WWW 承载：

- 首页品牌、视频能力和交付方式介绍。
- `/models` 及 `/models/:modelId` 公开模型目录与详情。
- `/apps` 及 `/apps/:appId` 公开应用目录、详情与当前版本。
- `/solutions/*`、`/developers`、`/docs`、`/pricing` 和 `/contact`。
- 跳转 Hub 在线体验、模型市场、应用市场、API Center 和登录入口的 CTA。

WWW 不承载 API Key、组织权益、余额、订单、任务记录、客户项目或应用安装操作。相关 CTA 必须携带稳定 ID 和来源参数跳转 `hub.verdantflare.ai`。

部署时 HTML 入口和 SPA 回退页使用 `Cache-Control: no-store`，带内容哈希的静态资源仍可长期缓存，避免浏览器刷新后继续载入旧版目录布局。

首页从单屏作品展映开始。可用顶部导航选栏目，或点「继续阅读」、滚动鼠标、滑动触屏逐屏浏览：展映 → 创作方式 → 同片续读 → 数字世界 → Film AI OS → 三类市场。点击底部片名回到所选作品的展映首屏。`/?film=cosmos#how` 和 `/#how/read/cosmos` 分别打开科幻的创作首屏和续读；未指定时默认情感。除展映外保留页脚，旧订单链接仍进入费用说明。

展映页在「继续阅读」右侧显示「播放视频」，点击才加载当前作品的放映版。切换作品不会自动播放。高清版本咨询只出现在播放器的片名栏，邮件主题随片名和语言切换。关闭播放器后保留选片。

创作方式首屏和续读各显示同组 6 张剧照。点选缩略图或用左右键可切换本屏背景，再点选中的剧照恢复默认画面。选图不改阅读位置或地址，翻页后使用该页自己的构图。

[正式构建](.github/workflows/build.yml) 分别通过 `VITE_FILM_MEMORY`、`VITE_FILM_COSMOS`、`VITE_FILM_IDOL`、`VITE_FILM_WUXIA` 指定公开放映版。本地配置见 [.env.example](.env.example)。只接受 HTTPS 或同站绝对路径。某部影片未配置时隐藏该片的播放按钮，保留阅读。换片源时使用新地址，核对 MP4 类型和分段读取。地址对访客可见，不放密钥、私有地址或授权票据，不提交视频文件。

## 2. 公开目录事实源

公开页面统一从 `src/catalog/public.js` 读取 Control 的匿名只读 `/api/control/public/catalog`。新记录默认不公开；管理员显式公开的模型，以及已公开且位于 Preview/Stable 目录通道的应用才进入 WWW。接口只返回公开资料，不返回组织授权、内部验证、Key 或运行状态。页面不再打包静态价格和应用版本，接口失败时显示错误而不是旧样例。

数据流：

```text
Hub 管理端 → Control PostgreSQL → 匿名只读目录 API → WWW /models、/apps
```

公开模型报价仅供展示；实际模型可调用性、权限和结算由网关负责。公开应用版本仅为目录资料，不代表 Station 已安装。

## 3. 技术栈

- Vue 3
- Vite 6
- 原生 CSS
- Nginx 静态托管

## 4. 本地开发

```bash
npm ci
npm run dev -- --host 127.0.0.1
```

本地需同时启动 Control Service；Vite 将 `/api/control/public/*` 代理到 `http://localhost:8080`。容器 Nginx 在阿里云集群内将该只读路径代理到 Control。

跨站进入 Hub 的地址通过环境变量配置：

```bash
VITE_HUB_URL=https://hub.verdantflare.ai
```

构建和预览：

```bash
node --test tests/*.test.js
npm run build
npm run preview
```

## 5. 容器构建

```bash
docker build \
  -f docker/Dockerfile \
  -t "${REGISTRY_ENDPOINT_ALIYUN}/wod/verdantflare:www-1.3.0" \
  .
```

镜像只包含构建后的静态文件。Hub、Login、Control Service 和数据库均独立部署，不放入 WWW 容器。
