# 繁星喵｜个人介绍网站

一个以“语言、研究与实践”为主线的交互式个人介绍网站。页面采用编辑作品集式视觉语言，以新生成的文字、CSS 纸张造型和字母标识代替私人照片与档案扫描件。

## 网址链接

- **GitHub 公开仓库：**[fanxingmiao/fanxingmiao.github.io](https://github.com/fanxingmiao/fanxingmiao.github.io)
- **公开主页：**[https://fanxingmiao.github.io/](https://fanxingmiao.github.io/)
- **本地预览：**[http://localhost:7100/](http://localhost:7100/)（在项目目录运行 `npm run dev -- --host 0.0.0.0 --port 7100` 后访问。）

## 功能

- 中文／英文界面切换，并在当前浏览器记住语言偏好；
- 按研究写作、教学实践、实习协作、创作表达筛选代表项目；
- 项目详情弹窗，支持关闭按钮、Esc 与背景点击关闭；
- 可用鼠标及键盘方向键切换的四年时间轴；
- 移动端导航、响应式布局、减少动态效果偏好支持；
- 一键复制个人简介，并提供成功或失败反馈；
- 真实 GitHub 主页链接，无占位链接或虚假联系表单；
- 页脚可进入旧站区域，继续访问合并前的日志与网页练习。

## 内容边界

新主页文字为本次重新整理与撰写，不包含、引用或上传任何本科原档案文件。尤其不包含：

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
├── App.tsx       # 页面结构、交互与可访问性逻辑
├── content.ts    # 新撰写的中英文内容
└── index.css     # 视觉令牌、布局、响应式与动效
```

本工程为纯前端静态网站，不含账号、数据库、服务端接口或远程持久化。
