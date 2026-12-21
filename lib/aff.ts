// 实验性 AFF 配置（仅限 10 站实验，未改通用模板）
// 12h/48h 检查过审后可替换更高佣金主力链接；不退订旧项目以免丢归因
export interface AffOffer {
  id: string
  campaignId: number
  brand: string
  tag: string
  title: string
  desc: string
  cta: string
  badge: string
  href: string
  logo?: string
  image?: string
}

export const AFF_SITE_DOMAIN = "hela-of-mice-and-magic.wiki"
export const AFF_ENABLED = true

export const AFF_OFFERS: AffOffer[] = [
  {
    id: "govee",
    campaignId: 24808,
    brand: "Govee",
    tag: "Cozy Setup",
    title: "Warm Ambient LED Desk Lighting",
    desc: "Set a cozy atmosphere for Switch and Steam adventures with smart lamps.",
    cta: "Shop Govee",
    badge: "Official Store",
    href: "https://rthsu.com/g/yzzx0gmxy0bda39e49c53791d3d079/?ulp=https%3A%2F%2Fstore.govee.com%2F&subid=hela-of-mice-and-magic.wiki",
    logo: "/aff/logo-govee.png",
  },
  {
    id: "aliexpress",
    campaignId: 6115,
    brand: "AliExpress",
    tag: "Handheld Gear",
    title: "Switch Cases, Grips & Controllers",
    desc: "Protective carry cases, thumb grips, and wireless pads shipped worldwide.",
    cta: "See Deals",
    badge: "Global Deals",
    href: "https://rzekl.com/g/1e8d114494bda39e49c516525dc3e8/?ulp=https%3A%2F%2Fwww.aliexpress.com%2Fw%2Fwholesale-gaming-controller.html&subid=hela-of-mice-and-magic.wiki",
    logo: "/aff/logo-aliexpress.svg",
  },
]
