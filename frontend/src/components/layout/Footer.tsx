import React from 'react';
import { useWeather } from '../../context/WeatherContext';
import { CloudSun, ExternalLink, RefreshCw } from 'lucide-react';

export const Footer: React.FC = () => {
  const { lastUpdated, refetchWeather, isOffline } = useWeather();

  const formattedTime = lastUpdated 
    ? lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })
    : 'Recently';

  return (
    <footer className="relative z-10 mt-12 w-full border-t border-white/10 bg-slate-950/90 px-4 py-10 text-slate-400">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-sky-400/20 bg-sky-400/10 text-sky-300">
              <CloudSun className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-slate-100">Mausam X</p>
              <p className="mt-0.5 text-xs text-slate-500">Weather forecasts and atmospheric insights</p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2 sm:self-auto">
            <div className="flex items-center gap-2 text-xs">
              <span className={`h-2 w-2 rounded-full ${isOffline ? 'bg-amber-400' : 'animate-pulse bg-emerald-400'}`} />
              <span>{isOffline ? 'Offline snapshot' : `Updated ${formattedTime}`}</span>
            </div>

            <button
              type="button"
              onClick={() => refetchWeather()}
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              title="Refresh weather data"
              aria-label="Refresh weather data"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-8 border-t border-white/10 pt-6 sm:grid-cols-2 lg:grid-cols-[1fr_auto]">
          <section aria-labelledby="footer-attributions">
            <h2 id="footer-attributions" className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300">
              Data and map credits
            </h2>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs">
              {[
                { label: 'Open-Meteo', href: 'https://open-meteo.com/' },
                { label: 'RainViewer', href: 'https://www.rainviewer.com/' },
                { label: 'OpenStreetMap', href: 'https://www.openstreetmap.org/copyright' },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sky-300 underline decoration-sky-300/30 underline-offset-4 transition-colors hover:text-sky-200 hover:decoration-sky-200"
                >
                  {label}
                  <ExternalLink aria-hidden="true" className="h-3 w-3" />
                </a>
              ))}
            </div>
          </section>

          <section aria-labelledby="footer-legal">
            <h2 id="footer-legal" className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300">
              Information
            </h2>
            <nav aria-label="Legal and contact" className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs">
              <a href="/privacy-policy" className="transition-colors hover:text-white">Privacy Policy</a>
              <a href="/terms-of-use" className="transition-colors hover:text-white">Terms of Use</a>
              <a href="/cookie-preferences" className="transition-colors hover:text-white">Cookie Preferences</a>
              <a href="mailto:experimentalboys98@gmail.com" className="transition-colors hover:text-white">Contact</a>
            </nav>
          </section>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-white/5 pt-4 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Mausam X. Forecast information is provided for general guidance.</p>
          <p>
            Developed by{' '}
            <a
              href="https://www.linkedin.com/in/randeep-kumar-rai-291614321"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-slate-300 underline decoration-slate-500/40 underline-offset-4 transition-colors hover:text-sky-300"
            >
              Randeep Rai
              <ExternalLink aria-hidden="true" className="h-3 w-3" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
