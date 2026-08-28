# 玛丽爱做菜 · Mary Loves to Cook

「玛丽爱做菜」(Mary Loves to Cook) 的落地页 —— 玛丽是一位退休后的妈妈,
为家人和朋友烘焙低升糖肉松小贝,还自己种菜。网站以中文为主、英文点缀,
所有插画均为手写的内联 SVG 卡通,无任何图片资源。

**线上地址:** https://marylovestocook.apps.zzn.im
(备用:https://marylovestocook-production.up.railway.app)

## 技术栈

- [Astro 5](https://astro.build) 静态构建 —— 整个站点就是 `src/pages/index.astro` 一个文件
- [Hono](https://hono.dev) 服务器(`server.mjs`),通过 `@hono/node-server` 托管 `dist/`,监听 `$PORT`(默认 4321)

## 本地开发

```bash
npm install
npm run dev     # Astro 开发服务器
npm run build   # 静态构建到 dist/
npm start       # 用 server.mjs 托管构建产物
```

## 部署

托管在 [Railway](https://railway.app)(项目 `marylovestocook`,工作区
"xinbenlv's Projects")。在仓库根目录执行:

```bash
railway up
```

## DNS

`apps.zzn.im` 是委派给 Google Cloud DNS 的子域(托管区
`apps-zzn-im-zone`,GCP 项目 `apps-zzn-im`)。本应用的记录:

- CNAME `marylovestocook.apps.zzn.im` → `5rs16ddd.up.railway.app`
- TXT `_railway-verify.marylovestocook.apps.zzn.im`(Railway 域名验证)

TLS 证书为 Let's Encrypt,由 Railway 自动续期。
