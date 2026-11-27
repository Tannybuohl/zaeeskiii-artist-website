import { Fragment } from 'react';
import { ArrowUpRight, BadgeCheck } from 'lucide-react';
import { CONNECT_LINKS } from '../data/artist';
import { WaveformGraphic } from '../components/WaveformGraphic';

function WrapAtSlashUrl({ url }: { url: string }) {
  const parts = url.split('/');
  return (
    <>
      {parts.map((part, idx) => (
        <Fragment key={idx}>
          {part}
          {idx < parts.length - 1 ? (
            <>
              /<wbr />
            </>
          ) : null}
        </Fragment>
      ))}
    </>
  );
}

export function ConnectPage() {
  return (
    <section className="w-full overflow-hidden border-b border-white/15 bg-[#08080A] mosh-grid-bg">
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-12 lg:px-12 lg:py-20">
        {/* Page Header */}
        <div className="mb-8 border-b border-white/15 pb-6 sm:mb-12">
          <p className="font-mono text-xs tracking-wider text-[#8B5CF6]">
            04 CONNECT
          </p>
          <h1 className="mt-2 font-display text-[clamp(1.9rem,8.5vw,3.75rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
            DIRECT CONNECT
          </h1>
        </div>

        {/* ONLY Two Huge Detailed Link Cards */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
          {CONNECT_LINKS.map((item) => (
            <a
              key={item.platform}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[300px] min-w-0 flex-col justify-between border border-white/15 bg-black p-5 transition-all duration-150 hover:border-[#00FF66] hover:bg-[#0B0B10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66] sm:min-h-[340px] sm:p-8 lg:min-h-[380px] lg:p-12"
            >
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4 sm:pb-5">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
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
                    className="h-5 w-5 shrink-0 text-white/60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00FF66] sm:h-6 sm:w-6"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-8 min-w-0 sm:mt-10">
                  <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                    {item.platform}
                  </p>
                  <h2 className="mt-3 font-display text-[clamp(1.35rem,6.2vw,2.85rem)] font-extrabold tracking-tight text-white transition-colors group-hover:text-[#00FF66] [overflow-wrap:normal] [word-break:normal]">
                    {item.handle}
                  </h2>
                </div>
              </div>

              <div className="mt-8 min-w-0 sm:mt-10">
                <div className="mb-5 border border-white/10 bg-[#08080A] p-4 sm:mb-6">
                  <WaveformGraphic variant="track" className="h-10 w-full" />
                </div>

                <div className="flex flex-col items-stretch gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <span className="min-w-0 font-mono text-xs leading-relaxed text-white/60 [overflow-wrap:normal] [word-break:normal] sm:truncate">
                    <WrapAtSlashUrl url={item.url} />
                  </span>
                  <span className="green-glow-btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider sm:w-auto whitespace-nowrap shrink-0">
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
