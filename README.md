# Loon 新手上路

面向第一次使用 Loon 的中文入门网站，内容整理自
[Nitmi_Rules](https://github.com/Nitmi/Nitmi_Rules) README 中的
“Loon 小白使用教程”。网站用 5 个步骤引导用户完成基础配置、必要设置、
机场节点导入、插件安装和日常微调。

## 在线访问

- 正式网站：[loon.douok.de](https://loon.douok.de)
- Vercel 地址：[loon-guide.vercel.app](https://loon-guide.vercel.app)
- Sites 备用地址：[nitmi-loon-guide.paulmoody3201.chatgpt.site](https://nitmi-loon-guide.paulmoody3201.chatgpt.site)

## 技术栈

- Next.js 16、React 19、TypeScript
- 原生 CSS 和 Lucide React 图标
- Vercel 作为主生产环境
- vinext 和 Cloudflare Workers 用于 Sites 备用构建

网站只提供公开教程内容，不保存用户账号、教程进度或表单数据，也不需要数据库。

## 本地开发

需要 Node.js `>=22.13.0`。

```bash
npm install
npm run dev
```

常用命令：

```bash
npm run dev       # 启动 vinext 本地开发服务
npm run build     # 构建 Sites/vinext 版本
npm test          # 构建并检查关键教程内容
npm run lint      # 运行 ESLint
npx next build    # 验证 Vercel/Next.js 生产构建
```

## 项目结构

```text
app/
  layout.tsx      页面元数据和根布局
  page.tsx        教程页面及交互
  globals.css     全局样式和响应式布局
public/
  loon-config-diagram.png  Loon 设置参考图
  favicon.png              网站图标
  og.png                   社交分享图片
tests/
  rendered-html.test.mjs   构建结果内容检查
worker/
  index.ts                 Sites 备用版本的 Worker 入口
```

## 内容维护

教程正文主要位于 `app/page.tsx`，样式位于 `app/globals.css`。更新教程时应同步
检查导入链接、外部插件市场链接和设置参考图，并运行：

```bash
npm test
npx next build
```

## 部署

GitHub 仓库的 `main` 分支已连接 Vercel。推送到 `main` 会自动创建生产部署，
其他分支和 Pull Request 会生成预览部署。

`loon.douok.de` 通过 Cloudflare DNS 以仅 DNS 模式指向 Vercel。ChatGPT Sites
保留默认域名作为备用版本，不承载正式自定义域名。
