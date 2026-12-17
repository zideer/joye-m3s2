# joye-m3s2

《佳宜时光》初三下学期（M3-S2 · 中考篇），35 篇原创儿童校园成长故事。初中篇完结册，骨架来自 joye-m3s1。

## 这一册讲什么

- 二月二十六日开学，离中考一百天：教室后面的倒计时牌，一天撕一页；韩梅说，攒了一年的力气，最后一百米再掏。
- 三月八日，距离六月十六日整整一百天。体育中考的三分三十，是账本上最后一笔账；春分的影子开始了新的一圈。
- 四月：一模考试，起落；清明，谷雨；志愿的第一次预填。
- 五月：二模，小满；志愿表上的六个格子；夏天提前到了。
- 六月十六、十七日：中考两天；六月二十一日：毕业典礼。
- 六月下旬：查分、分数线；七月：录取、告别、暑假与新的开始。
- 这一册的主题是“最后一百米”：不抢，不散，把攒的力气全掏出来——然后，好好说再见。

## 插图

暂未生成，全部故事封面先落回 `public/images/placeholder.svg`。图片路径已按约定写好：

- 故事封面：`public/images/stories/NN.webp`（1024×768）
- 章节封面：`public/images/chapters/chapter-N.webp`（1536×1024）
- 人物：`public/images/characters/*.webp`（900×1200）
- 首页大图：`public/images/hero/hero.webp`（1792×1024）
- 场景图：`public/images/scenes/*.webp`（1024×768）

把原图放进 `raw-images/generated/`，再跑 `npm run images` 即可转成 WebP。

## 命令

```bash
npm install
npm run dev       # 本地开发，端口 5190
npm run validate  # 校验 35 篇故事的结构、字数与时间线
npm run build     # 生成 sitemap 并打包到 dist
npm run preview   # 预览打包结果，端口 4190
```
