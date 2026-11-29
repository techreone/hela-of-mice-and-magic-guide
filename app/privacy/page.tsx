import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from '../../lib/site-config'
export const metadata = {
  title: `Privacy Policy — ${SITE_NAME}`,
  description: `Privacy policy for ${SITE_NAME}: what the site logs, which third parties are involved, and how to contact us.`,
  alternates: { canonical: `${SITE_URL}/privacy` },
}

export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-12 space-y-6 text-zinc-300">
      <h1 className="text-3xl font-bold text-white">{`Privacy Policy — ${SITE_NAME}`}</h1>
      <p>
        This is a static guide site. There are no accounts, no comments, no newsletters and no
        user-submitted profiles. You can read every page without giving us a name or an email
        address.
      </p>
      <h2 className="text-xl font-semibold text-white pt-2">What is collected</h2>
      <p>
        The site is served by Cloudflare Pages, which processes standard request data such as IP
        address, user agent, requested URL and timestamp for delivery and abuse prevention. That
        data is handled under Cloudflare&apos;s privacy terms. We do not maintain our own visitor
        profiles.
      </p>
      <p>
        Analytics are not enabled at the time of writing. If a privacy-friendly analytics tool is
        added later, this page will name it and describe what it records before it goes live.
      </p>
      <h2 className="text-xl font-semibold text-white pt-2">Cookies and advertising</h2>
      <p>
        The site does not set advertising cookies and does not run third-party ad scripts. Ad slots
        in the template are disabled. If advertising is introduced, the policy will be updated
        first, including the vendor names and the choices available to you.
      </p>
      <p>
        Some pages link to external stores and publishers. Those sites have their own privacy
        policies, and visiting them is subject to their terms, not ours.
      </p>
      <h2 className="text-xl font-semibold text-white pt-2">Your choices</h2>
      <p>
        Because we do not hold accounts or contact lists, there is no profile to delete. If you have
        emailed us, you can ask us to delete the correspondence and we will remove it unless we are
        required to keep it.
      </p>
      <h2 className="text-xl font-semibold text-white pt-2">Contact</h2>
      <p>
        Questions about this policy:{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">
          {CONTACT_EMAIL}
        </a>
        . This page was last reviewed on 30 November 2026.
      </p>
    </main>
  )
}
