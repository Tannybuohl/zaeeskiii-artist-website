import { ArrowUpRight, BadgeCheck } from 'lucide-react';
import { CONNECT_LINKS } from '../data/artist';

export function ConnectSection() {
  return (
    <section id="connect" className="border-b border-white/15 bg-black">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
        {/* Section Header */}
        <div className="mb-10 border-b border-white/15 pb-6">
          <p className="font-mono text-xs tracking-wider text-[#8B5CF6]">
            04 CONNECT
          </p>
          <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            DIRECT CONNECT
          </h2>
        </div>

        {/* Only Two Link Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CONNECT_LINKS.map((item) => (
            <a
              key={item.platform}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between border border-white/15 bg-[#08080A] p-8 transition-all duration-150 hover:border-[#00FF66] hover:bg-[#0D0D12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66]"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <span
                    className="font-mono text-xs font-bold uppercase tracking-wider"
                    style={{ color: item.accent }}
                  >
                    {item.platform}
                  </span>
                  {item.verified && (
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[#00FF66]">
                      <BadgeCheck
                        className="h-4 w-4"
                        aria-label="Verified"
                      />
                      <span>Verified</span>
                    </span>
                  )}
                </div>
                <ArrowUpRight
                  className="h-5 w-5 text-white/60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00FF66]"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-10 border-t border-white/10 pt-6">
                <p className="font-display text-3xl font-extrabold tracking-tight text-white transition-colors group-hover:text-[#00FF66] sm:text-4xl">
                  {item.handle}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
