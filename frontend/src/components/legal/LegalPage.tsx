import React, { useEffect } from 'react';

export type LegalPageType = 'privacy' | 'terms' | 'cookies';

const pageTitles: Record<LegalPageType, string> = {
  privacy: 'Privacy Policy',
  terms: 'Terms of Use',
  cookies: 'Cookie Preferences',
};

const pageDescriptions: Record<LegalPageType, string> = {
  privacy: 'Learn how Mausam X handles location requests, browser storage, weather data, and third-party services.',
  terms: 'Read the terms and important weather-information disclaimers for using Mausam X.',
  cookies: 'See which browser storage Mausam X currently uses and the status of optional analytics and advertising.',
};

const legalRoutes: Array<{ page: LegalPageType; path: string; label: string }> = [
  { page: 'privacy', path: '/privacy-policy', label: 'Privacy Policy' },
  { page: 'terms', path: '/terms-of-use', label: 'Terms of Use' },
  { page: 'cookies', path: '/cookie-preferences', label: 'Cookie Preferences' },
];

const LegalPage: React.FC<{ page: LegalPageType }> = ({ page }) => {
  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = `${pageTitles[page]} | Mausam X`;
    if (description) description.content = pageDescriptions[page];
    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== undefined) description.content = previousDescription;
    };
  }, [page]);

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:py-16">
      <main className="mx-auto max-w-3xl">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm text-sky-300 transition-colors hover:text-sky-200"
        >
          <span aria-hidden="true">←</span> Back to Mausam X
        </a>
        <nav aria-label="Legal pages" className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs">
          {legalRoutes.map((route) => (
            <a
              key={route.page}
              href={route.path}
              aria-current={page === route.page ? 'page' : undefined}
              className={`underline underline-offset-4 transition-colors ${
                page === route.page ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {route.label}
            </a>
          ))}
        </nav>

        <article className="mt-6 rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">Mausam X</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{pageTitles[page]}</h1>
          <p className="mt-3 text-xs text-slate-400">Last updated: December 9, 2026</p>

          {page === 'privacy' && (
            <div className="mt-8 space-y-7 text-sm leading-7 text-slate-300">
              <section>
                <h2 className="text-lg font-semibold text-white">Who operates this site</h2>
                <p>Mausam X is operated by Randeep Kumar Rai. For privacy questions or requests, email <a className="text-sky-300 underline underline-offset-2" href="mailto:experimentalboys98@gmail.com">experimentalboys98@gmail.com</a>.</p>
              </section>
              <section>
                <h2 className="text-lg font-semibold text-white">Information used by Mausam X</h2>
                <p>You can search for cities or choose to share your location using your browser’s location permission. The selected city or coordinates are used to request weather and air-quality information. City preferences, recent searches, settings, and an offline weather snapshot are stored in your browser using local storage and IndexedDB so the app can remember your choices and work offline. The offline snapshot may include the selected location and its weather data.</p>
                <p className="mt-2">Mausam X does not currently require an account and does not run its own analytics or advertising trackers. The app’s hosting provider may process standard technical request logs.</p>
              </section>
              <section>
                <h2 className="text-lg font-semibold text-white">Third-party services</h2>
                <p>Weather, air quality, city search, reverse-geocoding, maps, radar, and fonts are provided through third parties such as Open-Meteo, OpenStreetMap/Nominatim, CARTO, RainViewer, and Google Fonts. When you use those features, your browser may send the relevant search term or location coordinates and standard connection information (such as your IP address) to the provider. Those providers handle information under their own privacy policies.</p>
              </section>
              <section>
                <h2 className="text-lg font-semibold text-white">Storage and your choices</h2>
                <p>The app uses browser storage for its settings, saved and recent cities, offline weather data, and cached app files. You can remove this information by clearing Mausam X site data in your browser. You can deny or revoke location access in your browser settings; city search remains available without sharing your device location.</p>
                <p className="mt-2">No optional analytics or advertising technologies are active at this time. See <a className="text-sky-300 underline underline-offset-2" href="/cookie-preferences">Cookie Preferences</a> for the current storage status.</p>
              </section>
              <section>
                <h2 className="text-lg font-semibold text-white">Policy updates</h2>
                <p>This notice may be updated when the app or its providers change. The latest version will be posted on this page.</p>
              </section>
            </div>
          )}

          {page === 'terms' && (
            <div className="mt-8 space-y-7 text-sm leading-7 text-slate-300">
              <section>
                <h2 className="text-lg font-semibold text-white">Using the service</h2>
                <p>Mausam X provides weather forecasts, air-quality information, maps, and general informational insights. By using the site, you agree to use it lawfully and not to disrupt the service or misuse its third-party data sources.</p>
              </section>
              <section>
                <h2 className="text-lg font-semibold text-white">Weather and safety disclaimer</h2>
                <p>Forecasts and air-quality readings come from external providers and may be delayed, incomplete, or inaccurate. They are provided for general information only—not as emergency alerts, medical advice, or a substitute for official local warnings. For urgent weather or health decisions, consult your local authorities and qualified professionals.</p>
              </section>
              <section>
                <h2 className="text-lg font-semibold text-white">Third-party services and content</h2>
                <p>Some features depend on third-party APIs, maps, and data. Their availability and use are subject to the providers’ terms and licenses. Required provider attribution is shown in the site footer.</p>
              </section>
              <section>
                <h2 className="text-lg font-semibold text-white">Availability and changes</h2>
                <p>The service is provided “as is” and may change or become unavailable. To the extent allowed by applicable law, Mausam X makes no guarantee that information is uninterrupted or error-free and disclaims liability for decisions made using it.</p>
              </section>
              <section>
                <h2 className="text-lg font-semibold text-white">Contact</h2>
                <p>Questions about these terms can be sent to <a className="text-sky-300 underline underline-offset-2" href="mailto:experimentalboys98@gmail.com">experimentalboys98@gmail.com</a>.</p>
              </section>
            </div>
          )}

          {page === 'cookies' && (
            <div className="mt-8 space-y-7 text-sm leading-7 text-slate-300">
              <section>
                <h2 className="text-lg font-semibold text-white">Current status</h2>
                <p>No optional analytics or advertising cookies are currently active on Mausam X. There are no optional tracking categories to accept or reject right now.</p>
              </section>
              <section>
                <h2 className="text-lg font-semibold text-white">Functional browser storage</h2>
                <p>The app stores settings, saved cities, and recent searches in local storage, and saves an offline weather snapshot in IndexedDB (with a local-storage fallback). The service worker may cache app files for installation and offline use. This storage supports features you request; it is not currently used for advertising or analytics.</p>
              </section>
              <section>
                <h2 className="text-lg font-semibold text-white">Future choices</h2>
                <p>If optional analytics or advertising is introduced, this page will be updated and any required consent controls will be provided before those technologies are enabled. You can clear existing browser storage through your browser’s site-data settings.</p>
              </section>
              <p>For more detail, read the <a className="text-sky-300 underline underline-offset-2" href="/privacy-policy">Privacy Policy</a> or contact <a className="text-sky-300 underline underline-offset-2" href="mailto:experimentalboys98@gmail.com">experimentalboys98@gmail.com</a>.</p>
            </div>
          )}
        </article>
        <p className="mt-5 text-center text-xs text-slate-500">Mausam X · Weather forecasts and atmospheric insights</p>
      </main>
    </div>
  );
};

export { LegalPage };
