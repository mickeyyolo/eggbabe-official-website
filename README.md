# 蛋宝宝 eggbabe 官网 · 使用说明

纯静态网站（HTML / CSS / 原生 JS），无需构建、无需后端，上传到任意虚拟主机或对象存储即可访问，直接绑定你的域名。

## 文件结构

```
├── index.html        首页（全部 7 个板块 + 页脚）
├── privacy.html      隐私政策（占位，待补充正文）
├── terms.html        服务条款（占位，待补充正文）
├── robots.txt        爬虫访问规则与站点地图地址
├── sitemap.xml       要提交给搜索引擎的规范网址
├── css/
│   └── style.css     全部样式
├── js/
│   ├── data.js       命运时刻数据池（语录100条 / 饮品·香味·物品各30 / 名字池）
│   └── main.js       全部交互逻辑
└── assets/           全部图片素材
    ├── logo.png          品牌 Logo（导航 + 页脚共用，已替换为正式版）
    ├── favicon.svg       浏览器标签页图标
    ├── hero-1.jpg ~ hero-4.jpg   主视觉轮播 4 张（已替换为正式图，1920×1080）
    ├── series-1.jpg / series-2.jpg  孵化系列 2 张（已替换为正式图，1200×1500）
    └── qr-rednote.png   小红书二维码（关于我们板块，已替换为正式图）
```

## 如何替换图片

最省事的方式：**用同名文件覆盖 `assets/` 里的占位图**。

- 如果新图是 `.jpg` / `.png`：可以直接把文件名改成 `hero-1.jpg` 等，然后在 `index.html` 中搜索对应文件名，把 `src="assets/hero-1.svg"` 改成你的扩展名（全站每处只有一行，很好找）。
- 建议尺寸：主视觉 1920×1080 或更大；孵化系列 1200×1500（竖图）；二维码正方形；Logo 透明底横版（高度约 64px 比例）。

## 待补充内容位置（index.html 内均有「预留」注释标记）

| 内容 | 位置 |
|---|---|
| 孵化系列图片介绍 | 第 Ⅲ 板块（已填入正式文案） |
| 核心科技 3 张卡片 | 第 Ⅴ 板块（已填入正式文案） |
| 8 个 FAQ 问题与回答 | 第 Ⅶ 板块（已填入正式文案） |
| 隐私政策 / 服务条款 | `privacy.html` / `terms.html` 正文 |

## 命运时刻 · 孵化编号说明

- 编号为**全网站真实累计**：使用免费计数服务 Abacus（`abacus.jasoncameron.dev`），每次点击「模拟孵化」全球同步 +1。
- 若该服务临时不可用，会自动退回访客本地累计，体验不中断。
- 日后若有自己的服务器，只需替换 `js/main.js` 顶部的 `COUNTER_HIT` / `COUNTER_GET` 两个地址。

## 其他

- 「预约领养」按钮（导航右上角 + 主视觉）已指向你的飞书表单链接。
- 命运时刻的语录 / 饮品 / 香味 / 物品 / 名字都在 `js/data.js` 里，直接增删数组条目即可。
- 页面已适配手机端（375px 起）与桌面端。

## 百度收录与部署验收

1. 一起发布首页、隐私政策页、服务条款页、CSS、JS 以及根目录的 `robots.txt` 和 `sitemap.xml`。检查 `https://eggbabe.com/`、`https://eggbabe.com/robots.txt` 和 `https://eggbabe.com/sitemap.xml` 均返回 HTTP 200，并分别返回 HTML、纯文本和 XML。如果用了 CDN，发布后检查边缘节点已返回新版内容。
2. 在主机或 CDN 将 HTTP 入口永久跳转到同路径的 HTTPS 入口，将 `https://eggbabe.com/index.html` 永久跳转到 `https://eggbabe.com/`。如果已启用 `www.eggbabe.com`，也将它永久跳转到非 www 主站并保留路径。首页的 canonical、站点地图和提交给百度的网址统一使用 `https://eggbabe.com/`。
3. 登录百度搜索资源平台，在站点管理添加 `https://eggbabe.com/`，按平台提示将验证文件发布到站点根目录，或把验证标签加入首页的 `<head>`，然后完成验证。[百度站点管理](https://ziyuan.baidu.com/site/index)
4. 完成站点验证后，用抓取诊断检查百度蜘蛛能访问首页并读到标题和正文，再到「普通收录」手动提交 `https://eggbabe.com/`。如果后台开放了 Sitemap 提交，也可提交 `https://eggbabe.com/sitemap.xml`。[抓取诊断](https://ziyuan.baidu.com/crawltools) · [普通收录](https://ziyuan.baidu.com/linksubmit/index)
5. 在「索引量」和「流量与关键词」中观察收录和搜索表现，并实搜「蛋宝宝官网」和「蛋宝宝 eggbabe」。提交有助于百度发现页面，收录时间和排名由搜索引擎决定。[百度搜索资源平台使用指南](https://ziyuan.baidu.com/college/articleinfo?id=3329)

站点地图目前只列首页。隐私政策和服务条款仍为占位内容，页面声明了 `noindex`。正式正文发布后，可根据索引需求调整该声明和站点地图。
