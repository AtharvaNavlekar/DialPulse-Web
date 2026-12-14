import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  ArrowRight, 
  Calendar, 
  Terminal, 
  PhoneCall, 
  Users, 
  Scale, 
  Sparkles, 
  Layers,
  Database,
  Lock,
  ArrowUpRight
} from 'lucide-react';
import { ProductModelDiagram } from '@/components/product/ProductModelDiagram';
import { ProductModuleExplorer } from '@/components/product/ProductModuleExplorer';
import { ProductLifecycle } from '@/components/product/ProductLifecycle';
import { ProductPersonas } from '@/components/product/ProductPersonas';
import { ProductArchitectureMatrix } from '@/components/product/ProductArchitectureMatrix';

export default function Product() {
  return (
    <div className="flex flex-col bg-white w-full max-w-full overflow-x-clip">
      
      {/* 1. HERO SECTION: DEFINING DIALPULSE AS AN OPERATING PLATFORM */}
      <section className="relative pt-10 pb-14 sm:pt-14 sm:pb-18 overflow-hidden bg-[#F7F9F8] border-b border-[#D8E0DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <p className="text-xs font-mono font-semibold text-[#00695C] tracking-wider uppercase mb-3">
            Multi-Tenant CRM Platform · Tenant Isolation Enforced
          </p>

          <div className="max-w-4xl">
            <h1 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-display font-extrabold text-[#18211F] tracking-tight leading-[1.08]">
              The complete communication & sales operating platform.
            </h1>

            <p className="text-base sm:text-lg text-[#52605C] mt-5 leading-relaxed font-normal max-w-3xl">
              DialPulse is a multi-tenant operating layer that synchronizes lead ingestion, in-browser calling, Messages, and team hierarchy under automated compliance guardrails and role-scoped visibility.
            </p>
          </div>

          {/* Quick Pillar Highlights Bar — Client-CRM Hairline Grid */}
          <div className="mt-8 rounded-[14px] border border-[#D8E0DD] bg-white overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E5ECE9]">
            <div className="p-4 sm:p-5 min-w-0">
              <div className="text-[11px] font-mono text-[#00695C] font-semibold">01. Capture & Pipeline</div>
              <div className="text-sm sm:text-base font-bold text-[#18211F] font-display mt-1">Custom lead schemas & Kanban</div>
            </div>

            <div className="p-4 sm:p-5 min-w-0 sm:border-l lg:border-l-0 border-[#E5ECE9]">
              <div className="text-[11px] font-mono text-[#00695C] font-semibold">02. Communicate</div>
              <div className="text-sm sm:text-base font-bold text-[#18211F] font-display mt-1">Call logging & Messages inbox</div>
            </div>

            <div className="p-4 sm:p-5 min-w-0 sm:border-t lg:border-t-0 border-[#E5ECE9]">
              <div className="text-[11px] font-mono text-[#00695C] font-semibold">03. Supervise</div>
              <div className="text-sm sm:text-base font-bold text-[#18211F] font-display mt-1">Role-based access boundaries</div>
            </div>

            <div className="p-4 sm:p-5 min-w-0 sm:border-t sm:border-l lg:border-t-0 lg:border-l-0 border-[#E5ECE9]">
              <div className="text-[11px] font-mono text-[#00695C] font-semibold">04. Comply & Audit</div>
              <div className="text-sm sm:text-base font-bold text-[#18211F] font-display mt-1">DNC checks & quiet-hour locks</div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 mt-7">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] h-11 px-6 rounded-[8px] bg-[#00695C] hover:bg-[#005449] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Book Architecture Demo</span>
            </Link>

            <a
              href="#explorer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] h-11 px-6 rounded-[8px] bg-white hover:bg-[#F1F5F3] text-[#18211F] text-sm font-semibold border border-[#D8E0DD] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Modules Below</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. CORE PRODUCT MODEL: VISUAL ARCHITECTURE */}
      <section className="py-12 sm:py-16 md:py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-teal-50 border border-teal-200 text-[#00695C] text-xs font-mono font-semibold uppercase tracking-wider mb-3">
              <Layers className="w-3.5 h-3.5" />
              Platform Structural Hierarchy
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-slate-900 tracking-tight">
              The DialPulse Product Model
            </h2>
            <p className="text-slate-600 text-base sm:text-lg mt-3 leading-relaxed">
              Every customer interaction flows through a coordinated hierarchy. Capture feeds communication, communication informs supervision, and all actions are governed by strict compliance and private AI synthesis.
            </p>
          </div>

          {/* Interactive Model Diagram */}
          <ProductModelDiagram />
        </div>
      </section>

      {/* 3. INTERACTIVE PRODUCT MODULE EXPLORER */}
      <section id="explorer" className="py-12 sm:py-16 md:py-20 bg-slate-50/60 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductModuleExplorer />
        </div>
      </section>

      {/* 4. END-TO-END OPERATIONAL LIFECYCLE */}
      <section className="py-12 sm:py-16 md:py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductLifecycle />
        </div>
      </section>

      {/* 5. MULTI-PERSONA VALUE: WHAT IT GIVES DIFFERENT KINDS OF USERS */}
      <section className="py-12 sm:py-16 md:py-20 bg-slate-50/60 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductPersonas />
        </div>
      </section>

      {/* 6. VERIFIED ARCHITECTURAL MATRIX & PRODUCT TRUTH */}
      <section className="py-12 sm:py-16 md:py-20 bg-slate-950 border-b border-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductArchitectureMatrix />
        </div>
      </section>

      {/* 7. ARCHITECTURAL EVALUATION & NEXT STEPS */}
      <section className="py-14 md:py-20 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#00695C] rounded-3xl p-6 sm:p-10 lg:p-14 text-white relative overflow-hidden shadow-2xl">
            {/* Background ambient circle */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#004D40] rounded-full blur-2xl pointer-events-none" />

            <div className="max-w-3xl relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20 text-teal-100 text-xs font-mono font-semibold uppercase tracking-wider mb-5">
                <Database className="w-3.5 h-3.5" />
                ENTERPRISE DEPLOYMENT READY
              </div>

              <h2 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight leading-tight">
                Ready to explore DialPulse for your communication team?
              </h2>

              <p className="text-teal-50 text-base sm:text-lg mt-5 leading-relaxed">
                Connect directly with our solutions engineering team to review tenant isolation policies, evaluate custom pipeline schemas, and test our WebRTC softphone in your environment.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mt-7">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 min-h-[44px] h-12 px-6 rounded-xl bg-white hover:bg-slate-50 text-[#00695C] text-sm font-bold tracking-normal transition-all shadow-md active:scale-[0.98]"
                >
                  <Calendar className="w-4 h-4 shrink-0" />
                  <span>Book Architecture Demo</span>
                </Link>

                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 min-h-[44px] h-12 px-6 rounded-xl bg-teal-900/60 hover:bg-teal-900/80 text-white text-sm font-semibold border border-teal-400/30 transition-all"
                >
                  <span>View Transparent Pricing</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </Link>

                <Link
                  to="/security"
                  className="inline-flex items-center gap-2 min-h-[44px] h-12 px-4 rounded-xl text-teal-100 hover:text-white text-sm font-medium transition-colors"
                >
                  <span>Security & Isolation Specs</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
