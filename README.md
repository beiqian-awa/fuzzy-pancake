# 北浅_awa 个人介绍网站

个人品牌/作品展示门户，纯前端整页滚动式单页应用（SPA-like），桌面端与移动端双形态自适应。

> ⟡ 站点地址：`https://me.beiqian.fun` （或同目录下 `server.py` 本地启动）

---

## ✦ 功能一览

| 模块 | 说明 |
|------|------|
|  **7 个内容页** | 封面 · 个人介绍 · 成长经历 · 项目展示 · 联系方式 · 合作伙伴 · 友情链接 |
|  **多语言（4 种）** | 简体中文 `zh-CN` / 繁體台灣 `zh-TW` / 繁體香港 `zh-HK` / English `en`，所有 UI 文字、时间轴、友链名皆可切换 |
|  **主题切换** | 浅色/深色模式一键切换，圆形径向扩散过渡动画 |
|  **背景音乐** | 内置一首 BGM（点击页面任意位置解锁自动播放），可随时暂停 |
|  **双形态导航** | 桌面端 = 顶部导航栏 + 右侧进度圆点；移动端 = 底部 Tab Bar（适配刘海屏 Home Indicator） |
|  **入场动画** | 每一页独立的从下/从上入场关键帧，时间轴节点按序淡入，双 rAF + animationend 多重兜底防闪烁 |
|  **完全响应式** | viewport-fit=cover + `100dvh` 动态视口；内部滚动区优先，再触发切页 |
|  **程序化滚动门闩** | 主动跳转（点击导航/圆点/键盘/滚轮）期间，锁定 IntersectionObserver 通道，防止长距离导航指示器 & 蓝点"跳回/抽风" |
|  **一键复制** | 微信号、粉丝群号、邮箱点击即复制到剪贴板，邮箱同时可 `mailto:` 唤起客户端 |
|  **数据可视化** | 技能雷达图、成长数据等基于 ECharts |
|  **底部备案栏** | 最后一页滑入，含公安备案图标、ICP/公网安备真实备案号与版权信息 |

---

## ✦ 技术栈

| 分类 | 选型 | 备注 |
|------|------|------|
| **语言** | HTML5 · CSS3 · Vanilla JavaScript（无任何框架） | 轻量、零构建、直接部署 |
| **CSS 体系** | CSS 变量驱动主题（`--accent` / `--nav-bg` / `--card-bg` 等） + BEM-like class | 深浅色模式通过根节点 `.light-mode` 类切换 |
| **动态渲染** | 原生 DOM 操作（自制 `$ / $all / icon` 工具函数） | 时间轴、项目卡片、友情链接、联系方式 4 大板块基于数组数据渲染 |
| **国际化（i18n）** | 自研翻译包（4 套语言字典）+ `data-i18n / data-i18n-title / data-i18n-attr` 属性驱动 | 静态 DOM 与动态节点均支持 |
| **入场动画** | `IntersectionObserver`（threshold=0.5 单值）+ `@keyframes` 关键帧 + `.in-view` 静态兜底 + `animation-finished` 内联强兜底 | 三层机制杜绝动画结束后闪烁 |
| **滚动/导航** | 容器级 `snapContainer.scrollTo({behavior:"smooth"})` 一步到位；`scrollend` + 超时双重解锁 | 拒绝逐页步进式"慢跳转" |
| **可视化** | Apache ECharts 5 | 引入 vendor/echarts.min.js |
| **图标系统** | 内联 SVG Sprite（`img/svg/icons.svg` 一次性加载 + `<use href="#icon-*">` 复用） | 零额外 HTTP 请求、支持 CSS 填充色继承 |
| **字体** | Google Fonts Noto Sans SC 本地化 vendor/fonts.css（3 字重） | 离线可显示 |

---

## ✦ 目录结构

```
me.beiqian.fun/
├── index.html             ← 页面骨架：导航、7 个 .snap-page、备案栏、预加载层
├── script.js              ← 核心逻辑：i18n、数据数组、IO、滚动门闩、主题/语言/音乐按钮
├── css/
│   └── style.css          ← 全站样式（含 @media ≤760px / ≤420px 移动端适配）
├── js/
│   └── charts.js          ← ECharts 图表初始化（技能雷达、数据面板）
├── vendor/
│   ├── echarts.min.js     ← ECharts 库
│   ├── fonts.css          ← 本地化字体声明
│   └── fonts/             ← Noto Sans SC 字体文件（regular/medium/bold 三档）
├── img/
│   ├── favicon.ico
│   ├── avatar.png         ← 头像
│   ├── background.png     ← 背景大图
│   ├── mushu-logo.png     ← 合作伙伴企业 Logo
│   ├── beian-mps.png      ← 公安备案图标（下载自 beian.mps.gov.cn，本地引用）
│   └── svg/
│       └── icons.svg      ← SVG 图标精灵（message / mail / users / building / link / play / pause / globe / sun / moon 等）
├── music/
│   ├── music.flac         ← 背景音乐源文件
│   └── music.srt          ← 歌词字幕（可选）
├── server.py              ← 本地启动：python server.py 即可在 http://localhost:8000 预览
└── *.py                   ← 维护脚本（批量修改翻译包、CSS/JS 修复、移动端适配 patch 等）
```

---

## ✦ 快速开始

### 方式一：任意静态服务器
```bash
# Python 3
python server.py
# 或
python -m http.server 8000

# Node.js
npx serve .
```
然后浏览器打开 `http://localhost:8000`。

### 方式二：直接打开
双击 `index.html` 即可（部分浏览器对 `XMLHttpRequest` 加载 SVG sprite 有 file:// 限制，建议用本地服务器）。

---

## ✦ 交互说明

### 切页方式
| 入口 | 行为 |
|------|------|
| 鼠标滚轮 ↑↓ | 一页一步滚动（`scrollLocked` 620ms，移动端 420ms 防连点） |
| 键盘 `↑ ↓ / PageUp PageDown / 空格` | 同上 |
| 顶部导航按钮 / 右侧圆点（桌面） / 底部 Tab（移动端） | **一步直达**目标页 + 门闩屏蔽中间页 IO 干扰 |
| 触屏上下滑动（≥50px） | touchend 时判定方向翻页 |

### 顶栏右侧圆形按钮
| 按钮 | 作用 |
|------|------|
|  音乐 | 播放 / 暂停背景音乐（首次需用户点击解锁浏览器静音策略） |
|  语言 | 依次切换 `中 → 繁 → 港 → EN`，自动重新对齐 nav-indicator 位置 & 重建时间轴观察器 |
|  主题 | 浅色 ⇄ 深色，圆形径向平滑扩散过渡（~960ms） |

---

## ✦ 自定义与维护指南

###  修改文案/翻译包
在 `script.js` 搜索 `I18N.packs`，4 个语言包内的 key 直接修改即可。**新文案必须在 4 个包里同时存在**，否则会 fallback 显示 key 本身。

```js
// 例：zh-CN 包（文件 ~ L1100 附近）
'filing.icp': '鄂ICP备2026064087号-1',
'filing.police': '鄂公网安备42122102000262号',
```

###  新增/修改成长经历
数组位于 `script.js` 的 `timelineData`：
```js
var timelineData = [
  { year:"2020", title:"初识编程", desc:"……", icon:"code" },
  // ……
];
```
同时在 4 个翻译包中补齐 `timeline.N.year / title / desc`，刷新即生效，无需改 HTML。

###  新增/修改友情链接
数组位于 `script.js` 的 `friendLinks`：
```js
var friendLinks = [
  { name:"站点名", url:"https://example.com/" },
];
```
同时在翻译包补齐 `friend.N.name`（显示名来自翻译包以支持多语言）。

###  修改联系方式
数组位于 `script.js` 的 `contactData`，`action` 支持：
- `"copy"`：点击复制 `value`
- `"mailto"`：点击唤起邮件客户端 + 复制
- `"link"`：在新标签打开 `value`

同时在翻译包修改 `contact.N.text` 显示文字。

###  调整主色/主题
CSS 变量集中在 `css/style.css` 顶部 `:root` 和 `.light-mode` 两块：
```css
:root{ --accent:#0ea5e9; --bg:#0a0a0f; --text:#fff; ... }
.light-mode{ --bg:#f5f5f7; --text:#0f172a; ... }
```
直接改值即可全局生效。

---

## ✦ 联系方式

- **微信**：beiqian_123
- **邮箱**：beiqian_awa@foxmail.com
- **粉丝群**：1098537749
- **UP主主阵地**：Bilibili · 抖音 · 快手 · 小红书 · 视频号 等全平台矩阵

---

## ✦ 合作伙伴

本项目的商务合作主体为 **武汉牧书文化传媒有限公司**（Wuhan Mushu Culture Co., Ltd.），专注互联网领域新媒体服务，业务涵盖内容创意 / 账号孵化 / 达人商务 / 主播运营经纪 / 游戏发行 / 效果广告。

如需商务合作，请通过上方联系方式备注来意。

---

## ✦ 友情链接

- Nekonagi的个人博客 — https://nekonagi.com/
- 晨叶梦春的小屋 — https://www.yumeharu.top/

欢迎同类型站点互换友链，通过联系方式发消息即可。

---

## ✦ 备案信息

| 类别 | 编号 |
|------|------|
| ICP 备案 | **鄂ICP备2026064087号-1**（[查询链接](https://beian.miit.gov.cn/)） |
| 公安备案 | **鄂公网安备42122102000262号**（[查询链接](https://beian.mps.gov.cn/#/query/webSearch?code=42122102000262)） |
| 版权 | © 2026 北浅_awa · All Rights Reserved |

---

*文档最后更新：2026-08-21*
