import { ArrowUpRight, BadgeCheck } from 'lucide-react';
import { CONNECT_LINKS } from '../data/artist';
import { WaveformGraphic } from '../components/WaveformGraphic';

export function ConnectPage() {
  return (
    <section className="border-b border-white/15 bg-[#08080A] mosh-grid-bg">
      <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-12 lg:py-20">
        {/* Page Header */}
        <div className="mb-12 border-b border-white/15 pb-6">
          <p className="font-mono text-xs tracking-wider text-[#8B5CF6]">
            04 CONNECT
          </p>
          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            DIRECT CONNECT
          </h1>
        </div>

        {/* ONLY Two Huge Detailed Link Cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {CONNECT_LINKS.map((item) => (
            <a
              key={item.platform}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[380px] flex-col justify-between border border-white/15 bg-black p-8 transition-all duration-150 hover:border-[#00FF66] hover:bg-[#0B0B10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66] lg:p-12"
            >
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-5">
                  <div className="flex items-center gap-3">
                    <span
                      className="font-mono text-xs font-bold tabular-nums"
                      style={{ color: item.accent }}
                    >
                      {item.number}
                    </span>
                    <span aria-hidden="true" className="text-white/25">
                      /
                    </span>
                    <span
                      className="font-mono text-xs font-bold uppercase tracking-wider"
                      style={{ color: item.accent }}
                    >
                      {item.platform}
                    </span>
                    {item.verified && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#00FF66]">
                        <BadgeCheck className="h-4 w-4" aria-label="Verified" />
                        <span>Verified</span>
                      </span>
                    )}
                  </div>

                  <ArrowUpRight
                    className="h-6 w-6 text-white/60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00FF66]"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-10">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                    {item.platform}
                  </p>
                  <h2 className="mt-3 break-all font-display text-4xl font-extrabold tracking-tight text-white transition-colors group-hover:text-[#00FF66] sm:text-5xl">
                    {item.handle}
                  </h2>
                </div>
              </div>

              <div className="mt-10">
                <div className="mb-6 border border-white/10 bg-[#08080A] p-4">
                  <WaveformGraphic variant="track" className="h-10 w-full" />
                </div>

                <div className="flex items-center justify-between border-t border-white/15 pt-5">
                  <span className="truncate font-mono text-xs text-white/55">
                    {item.url}
                  </span>
                  <span className="green-glow-btn ml-4 inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0">
                    <span>Open {item.platform}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
