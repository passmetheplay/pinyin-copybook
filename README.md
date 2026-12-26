# pinyin-copybook

零依赖、纯前端、免登录、无水印的**带拼音田字格 / 米字格 A4 练字字帖生成器**（MIT 开源）。打开浏览器即可本地离线注音排版，点击打印直接输出干净 A4 练习纸。

![pinyin-copybook preview](./docs/preview.png)

## 功能特点

- **离线拼音注音**：内置开源 `pinyin-pro`，输入任意汉字自动生成带声调拼音，不请求后端、不上传输入内容。
- **12 册小学示例字库**：预置 1–6 年级上下册生字示例，支持一键切换或粘贴 1–24 个自定义汉字。
- **完整 A4 排版控制**：
  - 田字格 / 米字格切换
  - 经典红格 / 护眼绿格 / 打印浅灰三种配色
  - 描 1 个 / 描 3 个 / 全部描红 / 全空白练写
  - 拼音显示开关与自定义纸张标题（附姓名 / 日期栏）
  - 超过 12 行自动分页为多张 A4 纸
- **印刷级 `@media print`**：隐藏顶部工具栏与页脚，强制 `print-color-adjust: exact` 保留浅色格线与描红字迹。
- **零构建步骤、零外部依赖**：纯 HTML + CSS + 原生 ES Module，安全使用 DOM API（无 `innerHTML` 拼接用户输入）。

## 本地运行与测试

```bash
git clone https://github.com/passmetheplay/pinyin-copybook.git
cd pinyin-copybook
python3 -m http.server 8080
```

浏览器访问 `http://localhost:8080/` 即可使用。运行内置烟雾测试（Node.js 18+）：

```bash
node --test tests/smoke.test.mjs
```

## English Summary

**pinyin-copybook** is a zero-dependency, offline-first vanilla HTML/CSS/ES-Module generator for **printable A4 Chinese Pinyin writing worksheets** (Tianzi-ge / Mizi-ge grids). Powered by `pinyin-pro` in the browser with no backend, login, ads, or watermarks. Includes sample character sets for grades 1–6 (12 volumes), grid colors, tracing density options, automatic 12-row-per-page A4 pagination, and crisp `@media print` rules.

## 在线体验与同系列免费纯静态学习工具

- **在线体验（免安装）**：<https://xiaomiao.englishserver.cloud/zitie.html>
- **小妙学习工具总站**（舒尔特方格 / 拼音快查 / 五笔反查 / LaTeX 速查）：<https://xiaomiao.englishserver.cloud/>
- **小妙打字通网页版**（292 关拼音盲打与小学/中考英语单词打字）：<https://typing.englishserver.cloud/>
- **听写神器网页版**（20 册同步教材报听写与 A4 看拼音写词语打印）：<https://tingxie.englishserver.cloud/>
- **儿童英语单词卡网页版**（100 张 3D 毛绒单词卡点读与 A4 裁剪闪卡）：<https://wordcard.englishserver.cloud/>

## 致谢与许可

- 本项目代码采用 [MIT License](./LICENSE)。
- 内置 `vendor/pinyin-pro.js` 遵循其原始 MIT 许可（见 [vendor/pinyin-pro.LICENSE](./vendor/pinyin-pro.LICENSE)）。
