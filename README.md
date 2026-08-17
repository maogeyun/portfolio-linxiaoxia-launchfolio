# 林小夏 · 产品体验设计实习作品集（LaunchFolio 节奏）

可本地打开的静态多页面作品集。视觉、区块节奏与交互对齐 [LaunchFolio](https://launchfolio.framer.website/)，内容语义改为实习投递：无定价、无 Stripe、无预约系统。

- 对照原版（青绿）：`../portfolio-linxiaoxia/`
- 对照 Majd 浅色版：`../portfolio-linxiaoxia-dark/`
- 本目录为第三套皮肤，旧两套未改动

## 如何打开（推荐）

### 方式 A：一键预览

双击本目录中的 **`打开作品集.command`**  
会启动本地服务并自动用浏览器打开 `http://127.0.0.1:8767/`。

> 首次若提示安全限制：右键 → 打开 → 仍要打开。

### 方式 B：直接打开文件

用 Chrome / Safari / Edge 打开根目录的 `index.html`。

## 网站地图

| 页面 | 路径 |
|------|------|
| 首页 | `index.html` |
| 作品索引 | `work/index.html` |
| 校园二手交易 App 改版 | `work/campus-secondhand/index.html` |
| 图书馆预约体验优化 | `work/library-booking/index.html` |
| AI 笔记工具概念设计 | `work/ai-notes/index.html` |
| 设计札记 | `notes/index.html` |
| 关于 | `about/index.html` |
| 联系 | `contact/index.html` |

## 首页结构

1. 悬浮胶囊顶栏（头像 + 姓名 + 作品/能力/札记 + 联系）  
2. 双栏 Hero（状态点、主标题、头像胶囊 CTA、扇形项目叠卡）  
3. 星级社会证明（3 个完整案例，无虚构客户数）  
4. 精选项目 2×2  
5. 大号证言  
6. 能力 + 工具跑马灯  
7. 关于 + 经历手风琴  
8. 设计札记预览  
9. 页脚巨字收口  
10. 底部联系坞 + 联系浮层（mailto）

## 视觉 token

- 底 `#F4F4F5` · 字 `#111111` · 辅灰 `#8A8A8A` · 状态绿仅用于「可联系」圆点
- 强调靠黑底胶囊钮与字重，不使用电蓝或琥珀主色
- 动效：Lenis、滚动入场、项目卡 hover、跑马灯；遵循 `prefers-reduced-motion`

## 如何替换文案与材料

- **联系信息**：搜索邮箱、微信、手机号并替换。
- **简历**：覆盖 `assets/files/resume.pdf`。

## 投递建议

将整个 `portfolio-linxiaoxia-launchfolio` 文件夹压缩为 zip，与简历一并发送。
