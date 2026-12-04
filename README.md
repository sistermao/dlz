# 岚青 LANQING 独立站

这是可上传到 GitHub 仓库并部署到 Vercel 的完整 Next.js 项目，包含品牌首页、商品列表、商品详情、购物车、五行测试、联系表单、Stripe Checkout 和 Supabase 数据结构。

## 推荐发布方式

本项目含有 `/api/checkout`、`/api/contact` 和 `/api/stripe/webhook` 服务端接口，不能原样部署到只支持静态文件的 GitHub Pages。

推荐流程：

1. 将本目录中的文件上传到 GitHub 仓库。
2. 在 Vercel 中导入该 GitHub 仓库。
3. 在 Vercel 配置环境变量并部署。

完整操作步骤见 [GitHub上传与部署说明.md](./GitHub上传与部署说明.md)。

## 本地运行

```bash
npm install
cp .env.example .env.local
npm run dev
```

然后访问：

- 首页：`http://localhost:3000`
- 五行测试：`http://localhost:3000/test`

## 环境变量

`.env.example` 只包含变量名称，不包含任何密码或密钥。正式密钥应配置在 Vercel 项目设置中，不要提交到 GitHub。

- `NEXT_PUBLIC_SUPABASE_URL`：Supabase 项目地址
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`：Supabase 公共匿名密钥
- `SUPABASE_SERVICE_ROLE_KEY`：Supabase 服务端密钥
- `STRIPE_SECRET_KEY`：Stripe 服务端密钥
- `STRIPE_WEBHOOK_SECRET`：Stripe Webhook 签名密钥
- `NEXT_PUBLIC_SITE_URL`：正式网站地址，如 `https://your-project.vercel.app`

## 数据库与支付

- Supabase 初始化 SQL：`supabase/migrations/001_initial.sql`
- Stripe Webhook 地址：`https://你的域名/api/stripe/webhook`
- Stripe Webhook 事件：`checkout.session.completed`

未配置 Supabase 时，网站仍可使用内置演示商品；未配置 Stripe 时，结账接口会提示尚未配置。

## 验证命令

```bash
npm ci
npm run build
```

本交付版本已在 2026-12-04 完成一次正式构建验证。
