# 繁星喵｜个人经历入口

一个以“语言、研究与实践”为主线的交互式个人经历网站。首页是干净简洁的入口页，展示原创二次元“繁星喵”形象，下方选单可选择初中、高中、本科或研究生阶段；每个选项都会在新标签页打开对应经历页面。阶段页面使用新生成的文字摘要，不使用私人照片或档案扫描件。

## 网址链接

- **GitHub 公开仓库：**[fanxingmiao/fanxingmiao.github.io](https://github.com/fanxingmiao/fanxingmiao.github.io)
- **公开主页：**[https://fanxingmiao.github.io/](https://fanxingmiao.github.io/)
- **本地预览：**[http://localhost:7100/](http://localhost:7100/)（在项目目录运行 `npm run dev -- --host 0.0.0.0 --port 7100` 后访问。）

## 功能

- 首页为干净简洁的经历入口，下方选单可按时期选择；
- 首页和初中、高中、研究生经历页均支持中英双语切换，并与本科页共享语言偏好；
- 初中、高中和研究生经历页为统一排版的文字摘要；
- 本科经历页保留完整的项目筛选、详情弹窗、四年时间轴和中英文切换；
- 选单和阶段卡片点击后均通过新标签页打开，当前入口页保持不变；
- 响应式布局、键盘可用、减少动态效果偏好支持；
- 真实 GitHub 主页链接，无占位链接或虚假联系表单；
- 本科页页脚可进入旧站区域，继续访问合并前的日志与网页练习。

## 内容边界

首页二次元形象为本次生成的原创角色图，不使用私人照片。各阶段经历页面均为本次重新整理与撰写的文字摘要，不包含、引用或上传任何本地原档案文件。尤其不包含：

- 证件照、证件编号、成绩单、联系方式与学籍材料；
- 他人考核表、党团材料或其他第三方个人信息；
- 原始论文、教案、实习文件、软件安装包与配置缓存；
- 只有申请材料、但没有明确成果支持的“已获奖”表述。

合并前 `fanxingmiao.github.io` 仓库中的旧日志和侧边栏示例保存在 `public/legacy/`，与新主页分开；旧站中的第三方素材来源见 `CREDITS.md`。

## 技术

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 基础工程
- Lucide React 图标
- 原生 CSS OKLCH 色彩令牌与响应式网格

## 本地运行

```bash
npm install
npm run dev
```

Vite 支持通过 npm 转发地址和端口参数：

```bash
npm run dev -- --host 0.0.0.0 --port 7100
```

## 构建

```bash
npm run build
npm run preview
```

生产文件输出至 `docs/`，该目录会提交到仓库，供 GitHub Pages 以 `main` 分支的 `/docs` 目录发布。修改源码后需要重新运行 `npm run build` 并提交更新后的 `docs/`。`node_modules/`、旧的 `dist/`、类型构建缓存和本地验证文件均已加入 `.gitignore`。

## 主要文件

```text
src/
├── main.tsx             # 入口页与阶段页面路由
├── Entry.tsx            # 简洁经历入口和时期选单
├── StageExperience.tsx  # 初中、高中、研究生阶段页面
├── stage-data.ts        # 各阶段文字摘要内容
├── App.tsx              # 本科经历页的交互与可访问性逻辑
├── content.ts           # 本科阶段中英文内容
└── index.css            # 视觉令牌、布局、响应式与动效
```

本工程为纯前端静态网站，不含账号、数据库、服务端接口或远程持久化。
