// ── 个性化主题配置（唯一改这里）────────────────────────────
// ⚠️ 本文件是新站个性化的入口。出厂值全是 __PLACEHOLDER__ 标记，
//    不修改不会阻塞 build，但 check-placeholders 会持续 ⚠️ 提示并给出参考案例
//    （用户指令 2026-08-24：提示不拦截；原话存档于 PERSONALIZE.md）。
//
// 使用：把每个 '__...__' 占位值替换成你站点的真实值，然后跑：
//    npm run sync:theme   （把 token 注入 styles/globals.css）
//
// 参考实现：how-to-fish 站（海洋板岩蓝 + 天蓝/沙滩金主题）

export const THEME = {
  // ── 品牌身份 ──
  brandName: 'Hela: of Mice & Magic Guides', // 站点名（页头/TDK/JSON-LD）
  brandTagline: 'A tiny mouse, a magical frog backpack, and a whole forest of puzzles.', // 一句话定位（hero 副标/llms.txt）
  brandIcon: '/images/site/mark-256.webp', // 品牌图标路径（public/ 下，256x256 webp）

  // ── 底色体系（深色站：从黑到浅的 6 级表面色）──
  colorBg: '#0c1310', // 页面最底色
  colorSurface: '#131d17', // 卡片表面
  colorSurfaceAlt: '#18251d', // 次级卡片表面
  colorSurfaceHover: '#213026', // 按钮/hover 表面
  colorLine: '#2a3b30', // 1px 边线
  colorLineActive: '#45664f', // 激活/hover 边线

  // ── 文字灰阶 ──
  textMuted: '#9aab9e', // 弱化文字
  textSubtle: '#7e9284', // 次级图标/元信息
  textDim: '#56685b', // 最弱边框/提示

  // ── 双强调色（品牌个性所在，重点个性化项）──
  accent: '#a9d97c', // 主强调（链接/高亮/激活）——新叶绿
  accentHover: '#c3eb9c', // 主强调 hover
  accentDeep: '#6f9a4b', // 主强调深色变体
  accent2: '#f0c46a', // 次强调（徽章/点缀/hover glow）——灯笼暖黄
  accent2Soft: 'rgba(240, 196, 106, 0.12)', // 次强调浅底 rgba()
  accent2Border: 'rgba(240, 196, 106, 0.34)', // 次强调边框 rgba()

  // ── 形状 ──
  radiusCard: '1rem', // 卡片圆角（rounded-xl / rounded-none / …）
  radiusItem: '0.5rem', // 小件圆角（按钮/搜索结果行）

  // ── 深海滚动背景（DepthBackground 组件消费；中性默认值开箱可用，换肤时按游戏氛围调）──
  depthBottom: '#060a07', // 滚到底时的背景深色（比 colorBg 再深两档）
  depthGlow: '#a9d97c', // 顶部辉光颜色（跟随 accent 换，如海洋站填天蓝）

  // ── 主题图标（可选：components/icons/ThemeIcons.tsx 的导出名）──
  heroImage: '/images/hela-of-mice-and-magic/hero-forest.webp', // 首页 hero 背景图（public/ 路径，1920w webp）
} as const
