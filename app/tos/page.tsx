import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from '../../lib/site-config'
export const metadata = {
  title: `Terms of Service — ${SITE_NAME}`,
  description: `Terms of use for ${SITE_NAME}: informational guides, no warranty, third-party links and trademark notice.`,
  alternates: { canonical: `${SITE_URL}/tos` },
}

export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-12 space-y-6 text-zinc-300">
      <h1 className="text-3xl font-bold text-white">{`Terms of Service — ${SITE_NAME}`}</h1>
      <p>
        By using this site you agree to these terms. They are short because the site is simple: it
        publishes guide articles and links to stores.
      </p>
      <h2 className="text-xl font-semibold text-white pt-2">Informational use</h2>
      <p>
        The guides are provided for personal, informational use. They describe a game that may
        change after patches, and pre-release details are labelled as such. We work to keep pages
        accurate, but we do not guarantee that every route, value or store detail remains correct
        after a patch or a price change.
      </p>
      <h2 className="text-xl font-semibold text-white pt-2">No warranty</h2>
      <p>
        The site is provided &quot;as is&quot; without warranties of any kind. We are not liable for
        loss or damage arising from use of the site, including decisions made about a purchase or a
        playthrough. Verify time-sensitive details such as unlock times and prices on the storefront
        before you act.
      </p>
      <h2 className="text-xl font-semibold text-white pt-2">Intellectual property</h2>
      <p>
        <em>Hela: of Mice &amp; Magic</em> and related names, logos and screenshots belong to
        Windup Games, Knights Peak Interactive and their respective partners. They are used here for
        identification and commentary. Our original text may not be republished in bulk without
        permission; short quotations with a link are welcome.
      </p>
      <h2 className="text-xl font-semibold text-white pt-2">Third-party links</h2>
      <p>
        Links to Steam, PlayStation, Nintendo, Xbox and publisher pages are provided for reference.
        We do not control those sites and are not responsible for their content, pricing or
        availability.
      </p>
      <h2 className="text-xl font-semibold text-white pt-2">Changes</h2>
      <p>
        We may update these terms as the site changes. The date below is the latest review. Continued
        use after an update means you accept the revised terms.
      </p>
      <h2 className="text-xl font-semibold text-white pt-2">Contact</h2>
      <p>
        Questions:{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">
          {CONTACT_EMAIL}
        </a>
        . Last reviewed 30 November 2026.
      </p>
    </main>
  )
}
