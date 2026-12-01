# Noble logo 源文件

所有文件都是矢量 SVG，可以直接拖进 Figma、Illustrator、Inkscape 编辑。字标 noble 已经转成路径（轮廓），没装字体也不会变样。

| 文件 | 内容 |
| --- | --- |
| `noble-logo.svg` | 完整 logo：年轮 + noble 字标，透明背景，用在浅色背景上 |
| `noble-logo-on-dark.svg` | 完整 logo，年轮和字标是米白色，用在深色背景上 |
| `noble-logo-with-background.svg` | 完整 logo，带米白底色 |
| `noble-mark.svg` | 只有年轮图形（头像、图标、小尺寸用） |
| `noble-mark-on-dark.svg` | 只有年轮图形，深色背景版 |
| `noble-wordmark.svg` | 只有 noble 字标 |
| `noble-logo-layered.psd` | Photoshop 分层文件，3165×1158 像素：Background（米白背景）、Rings（年轮）、Seed（种子）、Wordmark noble（字标）各一层 |

## 图层

- `mark`：年轮图形，里面分 `ring-1`、`ring-2`、`ring-3` 三个椭圆（描边 7）和 `seed` 种子圆点。
- `wordmark-noble`：字标的轮廓路径。

## 规格

- 颜色：胡桃棕 `#5A3E2B`（年轮、字标）、种子绿 `#1F8A70`（种子）、米白 `#F4EFE6`（背景 / 深色版的年轮和字标）。
- 字体：Fraunces 144pt Bold（Google Fonts，免费商用）。字标已转曲，只有改字时才需要装字体。
- 年轮在 200×200 的画板里绘制：三个椭圆中心依次是 (102,100)、(99,102)、(96,104)，半径 34×32、55×51、76×72；种子中心 (106,98)，半径 12。圆心故意错开一点，像真实的年轮。
- 组合方式：年轮放大 1.6 倍，字标字号 180，字标起点在年轮中心右边 198，基线在年轮中心下方 70。

最终颜色和比例以这套文件为准。

## PSD 说明

PSD 里的图层是像素图层（4 倍分辨率，3165×1158），每层都是透明背景，可以单独隐藏、换色（图层样式 → 颜色叠加）或移动。需要放大到更大尺寸时，用 SVG 源文件重新导出，不要直接放大 PSD。
