'use client'

import { ExternalLink } from 'lucide-react'
import { AFF_ENABLED, AFF_OFFERS, AFF_SITE_DOMAIN } from '../lib/aff'

interface AffPromoCardProps {
  placement: 'sidebar' | 'mobile'
}

export default function AffPromoCard({ placement }: AffPromoCardProps) {
  const offers = AFF_OFFERS.filter((o) => Boolean(o.href && o.href.startsWith('http')))
  if (!AFF_ENABLED || offers.length === 0) return null

  const trackClick = (offerId: string, brand: string) => {
    if (typeof window !== 'undefined' && typeof (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag === 'function') {
      ;(window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', 'aff_click', {
        offer_id: offerId,
        brand,
        placement,
        site_domain: AFF_SITE_DOMAIN,
        page_path: window.location.pathname,
      })
    }
  }

  if (placement === 'mobile') {
    const primary = offers[0]
    return (
      <section
        aria-label="Partner Recommendation"
        className="lg:hidden my-5 rounded-[var(--radius-item)] border border-[var(--dark-5)] bg-[var(--dark-2)] p-3.5"
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {primary.logo ? (
              <span className="inline-flex items-center rounded-sm bg-white/95 px-1.5 py-0.5">
                <img src={primary.logo} alt={primary.brand} className="h-3.5 w-auto max-w-[84px] object-contain" loading="lazy" />
              </span>
            ) : (
              <span className="text-[11px] font-mono font-semibold text-[var(--grey-1)]">{primary.brand}</span>
            )}
            <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--grey-2)]">
              Sponsored
            </span>
          </div>
          <span className="rounded-sm bg-[var(--dark-3)] px-2 py-0.5 text-[10px] font-mono text-[var(--grey-1)]">
            {primary.badge}
          </span>
        </div>
        <div className="flex items-center justify-between gap-3">
          {primary.image && (
            <a
              href={primary.href}
              target="_blank"
              rel="sponsored nofollow noopener"
              onClick={() => trackClick(primary.id, primary.brand)}
              className="shrink-0 overflow-hidden rounded-[var(--radius-item)] border border-[var(--dark-5)]"
            >
              <img
                src={primary.image}
                alt={primary.title}
                className="h-16 w-20 object-cover block"
                loading="lazy"
              />
            </a>
          )}
          <div className="min-w-0 flex-1 space-y-1">
            <div className="text-sm font-semibold text-[var(--grey-1)] leading-snug line-clamp-1">
              {primary.title}
            </div>
            <p className="text-xs text-[var(--grey-2)] leading-relaxed line-clamp-2">
              {primary.desc}
            </p>
          </div>
          <a
            href={primary.href}
            target="_blank"
            rel="sponsored nofollow noopener"
            onClick={() => trackClick(primary.id, primary.brand)}
            className="shrink-0 inline-flex items-center gap-1 rounded-[var(--radius-item)] border border-[var(--accent-main)] bg-[var(--dark-3)] px-3 py-2 text-xs font-semibold text-[var(--accent-main)] transition-colors hover:bg-[var(--accent-main)] hover:text-[var(--dark-1)]"
          >
            <span>{primary.cta}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </section>
    )
  }

  return (
    <div aria-label="Partner Picks" className="mt-4 space-y-3">
      <div className="px-0.5 text-[10px] font-mono uppercase tracking-widest text-[var(--grey-2)]">
        Sponsored · Partner Picks
      </div>
      {offers.slice(0, 2).map((offer) => (
        <div
          key={offer.id}
          className="overflow-hidden rounded-[var(--radius-item)] border border-[var(--dark-5)] bg-[var(--dark-2)] transition-colors hover:border-[var(--dark-6)]"
        >
          {offer.image && (
            <a
              href={offer.href}
              target="_blank"
              rel="sponsored nofollow noopener"
              onClick={() => trackClick(offer.id, offer.brand)}
              className="block border-b border-[var(--dark-5)] bg-[var(--dark-3)]"
            >
              <img
                src={offer.image}
                alt={offer.title}
                className="block w-full h-auto object-cover"
                loading="lazy"
              />
            </a>
          )}
          <div className="p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              {offer.logo ? (
                <span className="inline-flex items-center rounded-sm bg-white/95 px-2 py-0.5">
                  <img
                    src={offer.logo}
                    alt={offer.brand}
                    className="h-4 w-auto max-w-[96px] object-contain"
                    loading="lazy"
                  />
                </span>
              ) : (
                <span className="text-[11px] font-mono font-semibold text-[var(--grey-1)]">
                  {offer.brand}
                </span>
              )}
              <span className="rounded-sm bg-[var(--dark-3)] px-2 py-0.5 text-[10px] font-mono text-[var(--grey-2)]">
                {offer.badge}
              </span>
            </div>
            <div className="text-sm font-semibold leading-snug text-[var(--grey-1)]">
              {offer.title}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--grey-2)]">
              {offer.desc}
            </p>
            <a
              href={offer.href}
              target="_blank"
              rel="sponsored nofollow noopener"
              onClick={() => trackClick(offer.id, offer.brand)}
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-[var(--radius-item)] border border-[var(--accent-main)] bg-[var(--dark-3)] px-3 py-2 text-xs font-semibold text-[var(--accent-main)] transition-colors hover:bg-[var(--accent-main)] hover:text-[var(--dark-1)]"
            >
              <span>{offer.cta}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      ))}
    </div>
  )
}
