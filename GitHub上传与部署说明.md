# GitHub 上传与 Vercel 部署说明

## 一、上传到 GitHub 网页

由于本项目包含约 100 个文件和较多图片，GitHub 网页单次上传可能触及文件数量限制。建议分两批上传。

### 第 1 批：源码和配置

在 GitHub 新建空仓库后，点击 **Add file > Upload files**，上传本目录中除 `public` 目录以外的全部文件和目录。

需要确保以下以点开头的文件也被上传：

- `.gitignore`
- `.env.example`

提交说明可填写：`Add LANQING website source`

### 第 2 批：图片和音频

再次点击 **Add file > Upload files**，上传整个 `public` 目录。

提交说明可填写：`Add website media assets`

上传完成后，仓库根目录应直接看到 `app`、`components`、`public`、`package.json` 等内容。不要把外层 `LANQING_GitHub上传包_2026-12-04` 文件夹作为仓库中的额外一层目录。

## 二、连接 Vercel 发布网页

1. 登录 Vercel，选择 **Add New > Project**。
2. 连接 GitHub，并导入刚创建的仓库。
3. Framework Preset 选择或自动识别为 **Next.js**。
4. Build Command 保持 `npm run build`。
5. 先不配置支付密钥也可以发布演示版；点击 **Deploy**。
6. 部署完成后，打开 Vercel 分配的网址，检查 `/`、`/shop` 和 `/test`。

## 三、配置正式功能

在 Vercel 项目的 **Settings > Environment Variables** 中配置 `.env.example` 列出的变量。密钥只能放在 Vercel 环境变量中，不要填写到源码或上传到 GitHub。

### Supabase

1. 创建 Supabase 项目。
2. 在 Supabase SQL Editor 执行 `supabase/migrations/001_initial.sql`。
3. 将项目 URL、Anon Key 和 Service Role Key 分别填入 Vercel。

### Stripe

1. 将 Stripe Secret Key 填入 `STRIPE_SECRET_KEY`。
2. 在 Stripe 创建 Webhook Endpoint：`https://你的正式域名/api/stripe/webhook`。
3. 订阅事件 `checkout.session.completed`。
4. 将 Webhook Signing Secret 填入 `STRIPE_WEBHOOK_SECRET`。
5. 将 `NEXT_PUBLIC_SITE_URL` 设置为完整正式网址，不要以 `/` 结尾。
6. 修改环境变量后，在 Vercel 重新部署。

## 四、发布后检查

- 首页可正常打开，图片和背景音乐资源无 404。
- `/shop` 能显示商品，商品详情页可进入。
- `/cart` 可以增减商品。
- `/test` 可以完成五行测试。
- 联系表单提交后能在 Supabase 中看到记录。
- Stripe 测试模式可以完成付款，并触发 Webhook。

## 五、GitHub Pages 说明

GitHub Pages 只能托管静态文件，无法运行本项目的支付、联系表单和 Webhook 接口。若只需要静态展示，可以另行制作静态版；当前交付包以保留完整功能为目标，应使用 Vercel、Netlify 或其他支持 Next.js 服务端接口的平台。
