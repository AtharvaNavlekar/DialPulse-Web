import React from 'react';
import { 
  SearchX, 
  HelpCircle, 
  ArrowRight, 
  Layers, 
  PhoneCall, 
  CheckCircle2, 
  AlertCircle,
  Database,
  Compass,
  Sparkles,
  FileQuestion
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function NotFoundHero() {
  return (
    <section className="relative pt-6 pb-12 sm:pt-10 sm:pb-16 overflow-x-clip">
      {/* Background Architectural Layer */}
      <div 
        aria-hidden="true" 
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,105,92,0.06),transparent_60%)] pointer-events-none" 
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* LEFT SIDE: Editorial Headline and Copy */}
          <div className="lg:col-span-7 flex flex-col items-start text-left min-w-0">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono font-semibold tracking-wider uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span>ERROR 404</span>
            </div>

            {/* Huge Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-display font-bold text-on-surface tracking-tight leading-[1.08] mb-6">
              Looks like <br className="hidden sm:inline" />
              <span className="text-primary">this lead went missing.</span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg lg:text-xl text-on-surface-variant leading-relaxed max-w-2xl mb-8">
              The page you're looking for isn't here. It may have moved, the link may be outdated, or the URL may have gone somewhere it shouldn't.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <Button href="/" size="lg" className="w-full sm:w-auto min-h-[44px] shadow-sm">
                Back to DialPulse
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>

              <Button href="/product" variant="outlined" size="lg" className="w-full sm:w-auto min-h-[44px]">
                Explore Product
              </Button>

              <Button href="/solutions" variant="text" size="lg" className="w-full sm:w-auto min-h-[44px] text-primary font-medium">
                View Solutions
              </Button>
            </div>
          </div>

          {/* RIGHT SIDE: Product-Inspired Missing CRM Record Visual */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end min-w-0">
            <div 
              aria-label="Conceptual illustration of an unlocated CRM record in the DialPulse pipeline"
              role="img"
              className="w-full max-w-md bg-surface-container-lowest border border-outline-variant/80 rounded-3xl p-4 sm:p-6 shadow-sm relative overflow-hidden"
            >
              {/* Subtle top pipeline header mock */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/50 pb-4 mb-5">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80 shrink-0" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0" />
                  <span className="text-xs font-mono font-medium text-on-surface-variant ml-1 truncate">
                    QUERY_ROUTE: 404_NULL
                  </span>
                </div>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 border border-amber-500/20 font-semibold">
                  UNASSIGNED
                </span>
              </div>

              {/* Centerpiece: Oversized 404 Constructed with CRM UI Tokens */}
              <div className="relative py-4 my-2 flex items-center justify-center">
                {/* Behind watermark glow */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
                  <span className="text-8xl sm:text-9xl font-display font-black text-primary select-none">404</span>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-3 w-full relative z-10">
                  {/* Digit 4 Card */}
                  <div className="h-28 sm:h-32 rounded-2xl bg-surface-container-low border border-outline-variant flex flex-col justify-between p-2.5 sm:p-3 relative group hover:border-primary/50 transition-colors min-w-0">
                    <span className="text-xs font-mono text-outline truncate">ID_PFX</span>
                    <span className="text-3xl sm:text-5xl font-display font-black text-[#1F3A5F] self-center">
                      4
                    </span>
                    <div className="flex items-center gap-1 text-xs font-mono text-on-surface-variant truncate">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <span className="truncate">STAGE</span>
                    </div>
                  </div>

                  {/* Digit 0 Record Search / Missing State */}
                  <div className="h-28 sm:h-32 rounded-2xl bg-amber-50/70 border border-amber-300/80 flex flex-col justify-between p-2.5 sm:p-3 relative shadow-inner min-w-0">
                    <div className="flex items-center justify-between text-xs font-mono text-amber-800 font-bold gap-1">
                      <span className="truncate">CARD</span>
                      <SearchX className="w-3.5 h-3.5 text-amber-700 animate-pulse shrink-0" />
                    </div>
                    
                    <div className="flex flex-col items-center justify-center py-0.5">
                      <span className="text-3xl sm:text-4xl font-display font-black text-amber-900 tracking-tighter">
                        0
                      </span>
                      <span className="text-xs font-mono font-bold text-amber-800 uppercase tracking-wider bg-amber-200/60 px-1.5 py-0.5 rounded truncate max-w-full">
                        404
                      </span>
                    </div>

                    <div className="text-xs font-mono text-amber-700 text-center truncate">
                      MISSING
                    </div>
                  </div>

                  {/* Digit 4 Card */}
                  <div className="h-28 sm:h-32 rounded-2xl bg-surface-container-low border border-outline-variant flex flex-col justify-between p-2.5 sm:p-3 relative group hover:border-primary/50 transition-colors min-w-0">
                    <span className="text-xs font-mono text-outline truncate">ID_SFX</span>
                    <span className="text-3xl sm:text-5xl font-display font-black text-[#1F3A5F] self-center">
                      4
                    </span>
                    <div className="flex items-center gap-1 text-xs font-mono text-on-surface-variant truncate">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <span className="truncate">ROUTE</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sub-Card: Pipeline Inspection Trace */}
              <div className="mt-4 pt-4 border-t border-outline-variant/60 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-on-surface-variant font-mono">
                  <span className="flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5 text-primary" />
                    <span>Lead Directory</span>
                  </span>
                  <span className="text-slate-500">0 matches found</span>
                </div>

                <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/50 text-xs font-mono text-on-surface-variant space-y-1">
                  <div className="flex justify-between gap-2">
                    <span className="text-outline shrink-0">REQUEST_PATH:</span>
                    <span className="text-on-surface font-semibold truncate">
                      {typeof window !== 'undefined' ? window.location.pathname : '/unresolved-route'}
                    </span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="text-outline shrink-0">RESOLUTION:</span>
                    <span className="text-amber-800 font-semibold truncate">SUPPRESSED_NO_ROUTE</span>
                  </div>
                </div>
              </div>

              {/* Bottom Decorative Pipeline Indicator */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-on-surface-variant font-mono">
                <span className="flex items-center gap-1 text-primary">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                  <span>DialPulse Routing Core</span>
                </span>
                <span className="text-slate-400">ACTIVE</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
