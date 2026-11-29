import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from '../../lib/site-config'
export const metadata = {
  title: `About — ${SITE_NAME}`,
  description: `About ${SITE_NAME}: independent English guides for Hela: of Mice & Magic, with sourcing notes and update policy.`,
  alternates: { canonical: `${SITE_URL}/about` },
}

export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-12 space-y-6 text-zinc-300">
      <h1 className="text-3xl font-bold text-white">{`About ${SITE_NAME}`}</h1>
      <p>
        {SITE_NAME} is an independent English guide site for <em>Hela: of Mice &amp; Magic</em>, the
        wholesome 3D adventure from Windup Games. We cover the parts the game explains lightly:
        release times, the Shade System, puzzle rules, co-op setup, collectibles, achievements and
        the platform differences that affect how the game feels to play.
      </p>
      <p>
        The site is written for players who are already in the world and want a clear answer, not a
        retelling of the announcement. Every guide separates what has been verified in a storefront,
        a first-party post or a playable build from what is still an inference. When a number is not
        published, we say so instead of filling the gap.
      </p>
      <p>
        Our sourcing rule is simple: release dates, platforms, prices and publisher credits come from
        the Steam listing and the official site first, then from first-party console storefronts.
        Gameplay details come from the demo or the released build. Pre-release achievement data is
        labelled as pre-release. If a page is wrong after launch, we correct it and change the
        last-updated date rather than quietly editing the claim.
      </p>
      <p>
        We are not affiliated with Windup Games, Knights Peak Interactive or any platform holder.
        Game names and trademarks belong to their owners. The site is reader-supported and does not
        run paid placements.
      </p>
      <p>
        Contact:{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">
          {CONTACT_EMAIL}
        </a>
      </p>
    </main>
  )
}
