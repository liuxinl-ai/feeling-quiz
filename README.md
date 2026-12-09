# 十二种情感人设测试

原创情境题趣味测试。保留十二种人设首屏入口、36 道情境题、每题 6 个选项、唯一主系结果与十二系占比。仅供趣味娱乐与自我探索，不构成心理诊断或专业建议。

前端可同时发布到 GitHub Pages 和国内静态服务器。Supabase Edge Function 负责可选的报告备份；PostgreSQL 保存报告摘要。答题、计分、结果卡和浏览器进度不依赖 Supabase。全部前端资源随网站发布，不依赖外部字体或脚本 CDN。

## 本地运行

需要 Node.js 22 及以上，无需安装运行依赖。

```sh
npm run build
npm test
npm run preview
```

浏览器打开 `http://localhost:4173/`。不配置云端参数时，仍能完成整个测试。也可用 `BASE_PATH=/feeling-quiz/` 启动预览，检查 GitHub 项目路径。

复制 `.env.example` 为 `.env`，填入 Supabase 项目的公开 URL 与 publishable key 后重建。构建脚本拒绝私密的 service role/secret key。`.env` 不提交；服务端密钥由 Supabase Edge 环境自动提供。

## Supabase

1. 使用专用项目，先检查现有数据库，应用 `supabase/migrations/20261209131202_quiz_reports.sql`。
2. 在项目 Auth 设置中开启 anonymous sign-ins。匿名访问仍会得到独立的 authenticated 身份，数据由 RLS 隔离。
3. `npm run build` 会把计分模块同步到 Edge Function；发布 `supabase/functions/quiz-reports`，保持 `verify_jwt=true`。
4. 函数默认允许 `https://liuxinl-ai.github.io`、`https://dogai.shop` 和 `https://www.dogai.shop`。增加入口时用函数环境变量 `ALLOWED_ORIGINS` 设置准确的逗号分隔来源。
5. 当前公开部署参数保存在 `deploy/public-config.json`，可供自动部署直接使用；也可用 GitHub Actions Variables 的 `SUPABASE_URL`、`SUPABASE_PUBLISHABLE_KEY` 覆盖。publishable key 允许公开，不是数据库管理密码，安全隔离依赖已启用的 RLS 与服务端身份校验。

只有用户确认备份时才上传选择；函数重新计算后只保存主系、分数、占比、时间和用于防重复的摘要指纹，不保存逐题选择。报告 SELECT/DELETE 只允许本人；直接 INSERT/UPDATE 被撤销，写入函数仅 service_role 可执行。每个匿名身份每小时最多新增 10 份摘要，相同作答重复备份返回原报告。匿名注册还受 Supabase Auth 的 IP 限流；如增长明显，应配置验证码和匿名身份清理，避免大量自动注册占用额度。

匿名凭证仅存在当前浏览器。换设备、切换网站地址、退出匿名身份或清除浏览器数据后，无法恢复这些报告。当前版本未提供跨设备账号同步；结果卡适合自己长期保存。各入口的本地进度也互相独立。

## GitHub Pages

仓库使用 public 可见性，分支 `main`。Settings → Pages → Source 选择 GitHub Actions。每次提交后工作流构建、运行测试并发布 `dist/`。保留相对资源路径，兼容 `https://用户名.github.io/仓库名/`。

GitHub Pages 是静态托管，数据库管理权限不会出现在前端。不要把 `.env`、Supabase service role key、访问令牌或私密文件放进仓库。

## 国内服务器

国内域名需等 ICP 审核通过，再部署公开入口与配置 DNS。当前方案保留已购买的腾讯云轻量服务器，不需要另外购买数据库或对象存储。配置模板在 `deploy/tencent/feeling-quiz.conf`。

部署到新版本目录后更新 `current` 软链接，便于保留旧版并回滚。根目录上传的是 `dist/` 中的网页文件；不要将仓库、`.git` 或后端密钥上传为公开文件。备案通过后设置 `ICP_NUMBER` 再构建，让页脚显示真实备案号并链接工信部；HTTPS 证书配置完成后再分享链接。

GitHub Pages、Supabase 的公网可达性不等于中国大陆网络稳定性。国内入口负责保障前端访问路径；Supabase 暂不可达时仍能答题、计算报告和保存图片，云端备份会提示失败并允许稍后重试。初次访问必须联网；浏览器支持 Service Worker 且成功缓存后，后续断网也可使用已缓存的测试。浏览器清理缓存会影响离线使用。

Supabase Free 项目可能因一周不活跃而暂停，不适合承诺后端永久在线；升级付费计划需要另行确认。不要用定时空请求规避免费计划规则。业务需要真正的可用性保证时，应另行评估有服务承诺的国内后端。

## 验证

`npm test` 检查唯一主系、总占比、计分模块一致性、后端鉴权/归属限制/输入验证、云端故障和凭证刷新等。发布后仍需检查真实 Supabase RLS（两个匿名身份互相不可读写）、报告备份/重复备份/删除和实际手机网络访问。

参考：[GitHub Pages 工作流](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)、[Supabase 匿名身份](https://supabase.com/docs/guides/auth/auth-anonymous)、[RLS](https://supabase.com/docs/guides/database/postgres/row-level-security)、[免费计划说明](https://supabase.com/pricing)。
