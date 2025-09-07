"use client";

import React from "react";
import { motion } from "framer-motion";
import { Zap, ShieldCheck, Link as LinkIcon, Activity, Lock, Cpu, ArrowRight, CheckCircle2, Server, Network, FileKey2, Workflow } from "lucide-react";

// Axon33 Landing Page — Light + Burnt Orange edition
// Palette: Light #e6e6dd (bg), Cards #f5f5f0, Border #d0d0c8, Orange #FF6B35, Blue #4F8CC9, Success #3ADE8D, Dark Text #2c2c2c

export default function Axon33Landing() {
  return (
    <div className="min-h-screen bg-[#e6e6dd] text-[#2c2c2c]">
      <NavBar />
      <main className="overflow-hidden">
        <Hero />
        <LogosMarquee />
        <ValueProps />
        <BridgeDiagram />
        <FeatureGrid />
        <HowItWorks />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-6 md:px-8 ${className}`}>{children}</div>
  );
}

function NavBar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-[#e6e6dd]/90 border-b border-[#d0d0c8]">
      <Container className="flex h-16 items-center justify-between">
        <a href="#" className="group flex items-center gap-2">
          <div className="relative h-7 w-7">
            <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#FF6B35] to-[#4F8CC9] opacity-90" />
            <span className="absolute inset-[2px] rounded-md bg-[#e6e6dd]" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xs font-semibold tracking-wider text-[#FF6B35]">33</span>
          </div>
          <span className="text-lg font-semibold tracking-tight text-[#2c2c2c]">Axon33</span>
        </a>
        <nav className="hidden items-center gap-6 md:flex text-sm text-[#666]">
          <a href="#features" className="hover:text-[#2c2c2c] transition">Features</a>
          <a href="#diagram" className="hover:text-[#2c2c2c] transition">Bridge</a>
          <a href="#pricing" className="hover:text-[#2c2c2c] transition">Pricing</a>
          <a href="#cta" className="inline-flex items-center gap-1 rounded-full border border-[#d0d0c8] px-3 py-1.5 text-[#2c2c2c] hover:border-[#FF6B35]/60 hover:bg-[#FF6B35]/10 transition">
            Get API Access <ArrowRight className="h-4 w-4" />
          </a>
        </nav>
      </Container>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-12rem] h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#FF6B35]/15 via-[#f5f5f0] to-[#4F8CC9]/15 blur-3xl" />
      </div>
      <Container className="flex flex-col items-center py-20 md:py-28">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-[#2c2c2c]"
        >
          The secure bridge between <span className="bg-gradient-to-r from-[#FF6B35] to-[#FF9A62] bg-clip-text text-transparent">AI</span> and healthcare systems
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-6 max-w-2xl text-center text-[#666]"
        >
          Axon33 is a compliance-first middleware that lets LLMs safely connect to EHRs, scheduling, and clinical workflows. One API. HIPAA guardrails. Hospital-ready.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a href="#cta" className="inline-flex items-center justify-center rounded-xl bg-[#FF6B35] px-5 py-3 text-white shadow hover:shadow-[0_0_25px_rgba(255,107,53,0.35)] transition">
            Get Early Access <ArrowRight className="ml-2 h-4 w-4" />
          </a>
          <a href="#diagram" className="inline-flex items-center justify-center rounded-xl border border-[#d0d0c8] px-5 py-3 text-[#2c2c2c] hover:border-[#FF6B35]/60 hover:bg-[#FF6B35]/10 transition">
            See how it works
          </a>
        </motion.div>
        <div className="mt-10 grid w-full max-w-3xl grid-cols-3 gap-4 text-center text-sm text-[#666]">
          <Stat label="HIPAA-ready" />
          <Stat label="Audit logging" />
          <Stat label="EHR adapters" />
        </div>
      </Container>
    </section>
  );
}

function Stat({ label }: { label: string }) {
  return (
    <div className="rounded-xl border border-[#d0d0c8] bg-[#f5f5f0] px-3 py-2 text-[#2c2c2c]">{label}</div>
  );
}

function LogosMarquee() {
  return (
    <section aria-label="Trusted by" className="py-10">
      <Container>
        <div className="flex items-center justify-center gap-10 opacity-70 grayscale">
          {["OpenAI", "Anthropic", "Google Health", "Epic", "Cerner", "Athena"].map((logo) => (
            <span key={logo} className="text-sm md:text-base">{logo}</span>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ValueProps() {
  const items = [
    { icon: <ShieldCheck className="h-5 w-5" />, title: "Compliance Guardrails", desc: "HIPAA-minded design, PHI encryption, role-based access, and tamper-evident audit logs." },
    { icon: <LinkIcon className="h-5 w-5" />, title: "Unified Integrations", desc: "Standardize across Epic, Cerner, athenahealth, scheduling APIs, and secure messaging." },
    { icon: <Zap className="h-5 w-5" />, title: "LLM-Oriented API", desc: "Drop-in endpoints for triage, intake, and scheduling with risk routing and human-in-the-loop." },
  ];
  return (
    <section id="features" className="py-16 md:py-24">
      <Container>
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((it) => (
            <div key={it.title} className="rounded-2xl border border-[#d0d0c8] bg-[#f5f5f0] p-6">
              <div className="mb-3 inline-flex items-center justify-center rounded-xl bg-[#FF6B35]/10 p-2 text-[#FF6B35]">
                {it.icon}
              </div>
              <h3 className="text-lg font-semibold text-[#2c2c2c]">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#666]">{it.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function BridgeDiagram() {
  return (
    <section id="diagram" className="py-20">
      <Container>
        <div className="mx-auto max-w-4xl rounded-2xl border border-[#d0d0c8] bg-[#f5f5f0] p-6 md:p-10">
          <h2 className="text-2xl font-semibold text-[#2c2c2c]">The Axon33 Bridge</h2>
          <p className="mt-2 max-w-2xl text-[#666]">
            A compliance-first routing layer that sits between AI models and hospital systems. We validate, log, and route outputs to the right workflow — safely.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <DiagramCard icon={<Cpu className="h-5 w-5" />} title="LLMs & Apps" lines={["OpenAI / Anthropic", "Copilots & agents", "Custom apps"]} />
            <DiagramArrow />
            <DiagramCard icon={<Server className="h-5 w-5" />} title="Axon33" lines={["Risk rules", "Audit chain", "PHI encryption", "Orchestration"]} center />
            <DiagramArrow />
            <DiagramCard icon={<Network className="h-5 w-5" />} title="Health Systems" lines={["EHRs (Epic/Cerner)", "Scheduling & messaging", "Telehealth & payers"]} />
          </div>
        </div>
      </Container>
    </section>
  );
}

function DiagramCard({ icon, title, lines, center }: { icon: React.ReactNode; title: string; lines: string[]; center?: boolean }) {
  return (
    <div className={`rounded-xl border p-5 ${center ? "border-[#FF6B35]/60 bg-[#FF6B35]/5" : "border-[#d0d0c8] bg-white"}`}>
      <div className="mb-3 inline-flex items-center gap-2 text-[#FF6B35]">{icon}<span className="text-sm uppercase tracking-wide text-[#666]">{title}</span></div>
      <ul className="space-y-2 text-sm text-[#666]">
        {lines.map((l) => (
          <li key={l} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#3ADE8D]" />{l}</li>
        ))}
      </ul>
    </div>
  );
}

function DiagramArrow() {
  return (
    <div className="relative hidden items-center justify-center md:flex">
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#4F8CC9]/60 to-transparent" />
      <ArrowRight className="absolute right-[-14px] h-5 w-5 text-[#666]" />
    </div>
  );
}

function FeatureGrid() {
  const features = [
    { icon: <Lock className="h-5 w-5" />, title: "Tamper-evident Audits", desc: "Hash-chained logs across all actions for enterprise trust and investigations." },
    { icon: <FileKey2 className="h-5 w-5" />, title: "PHI Encryption", desc: "App-layer AES-GCM encryption with strict access controls and key rotation." },
    { icon: <Workflow className="h-5 w-5" />, title: "Risk Routing", desc: "Block unsafe outputs, escalate uncertain cases, or auto-book safe requests." },
    { icon: <Activity className="h-5 w-5" />, title: "Observability", desc: "Metrics, traces, and real-time event streams without exposing PHI." },
  ];
  return (
    <section className="py-16">
      <Container>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-[#d0d0c8] bg-[#f5f5f0] p-6">
              <div className="mb-3 inline-flex items-center justify-center rounded-xl bg-[#FF6B35]/10 p-2 text-[#FF6B35]">{f.icon}</div>
              <h3 className="text-base font-semibold text-[#2c2c2c]">{f.title}</h3>
              <p className="mt-2 text-sm text-[#666]">{f.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { step: 1, title: "Send a Triage Request", desc: "Your copilot posts symptoms + context to Axon33 /triage with HMAC-signed headers." },
    { step: 2, title: "Risk Checks & Logging", desc: "We validate, redact PHI, apply rules, and record a hash-chained audit trail." },
    { step: 3, title: "Route or Book", desc: "Safe → schedule; unclear → human review; unsafe → blocked with rationale." },
  ];

  return (
    <section className="py-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-semibold text-[#2c2c2c]">How it works</h2>
          <p className="mt-2 text-[#666]">Built like Stripe: clean docs, sandbox keys, beautiful SDKs.</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.step} className="rounded-2xl border border-[#d0d0c8] bg-[#f5f5f0] p-6">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FF6B35]/10 text-lg font-bold text-[#FF6B35]">{s.step}</div>
              <h3 className="text-base font-semibold text-[#2c2c2c]">{s.title}</h3>
              <p className="mt-2 text-sm text-[#666]">{s.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="py-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-semibold text-[#2c2c2c]">Early access pricing</h2>
          <p className="mt-2 text-[#666]">Simple, usage-based pricing with a generous sandbox.</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
          <PriceCard tier="Sandbox" price="$0" features={["Test keys", "Mock EHR adapter", "Email support"]} highlight={false} />
          <PriceCard tier="Startup" price="$99/mo" features={["10k requests/mo", "HIPAA logging", "Webhook retries"]} highlight={true} />
          <PriceCard tier="Enterprise" price="Talk to us" features={["BAA + SSO", "Custom EHRs", "On-call SLA"]} highlight={false} />
        </div>
      </Container>
    </section>
  );
}

function PriceCard({ tier, price, features, highlight }: { tier: string; price: string; features: string[]; highlight?: boolean }) {
  return (
    <div className={`rounded-2xl border p-6 ${highlight ? "border-[#FF6B35]/60 bg-[#FF6B35]/5" : "border-[#d0d0c8] bg-[#f5f5f0]"}`}>
      <h3 className="text-lg font-semibold text-[#2c2c2c]">{tier}</h3>
      <div className="mt-2 text-3xl font-bold text-[#2c2c2c]">{price}</div>
      <ul className="mt-4 space-y-2 text-sm text-[#666]">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#3ADE8D]" />{f}</li>
        ))}
      </ul>
      <a href="#cta" className={`mt-6 inline-flex w-full items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition ${highlight ? "bg-[#FF6B35] text-white hover:shadow" : "border border-[#d0d0c8] text-[#2c2c2c] hover:border-[#FF6B35]/50 hover:bg-[#FF6B35]/10"}`}>Get started</a>
    </div>
  );
}

function CTA() {
  return (
    <section id="cta" className="py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-[#d0d0c8] bg-gradient-to-br from-[#4F8CC9]/10 via-[#f5f5f0] to-[#FF6B35]/10 p-8 md:p-12">
          <div className="absolute right-0 top-0 -z-10 h-56 w-56 translate-x-1/3 -translate-y-1/3 rounded-full bg-[#FF6B35]/15 blur-3xl" />
          <h2 className="text-2xl font-semibold text-[#2c2c2c]">Request early access</h2>
          <p className="mt-2 max-w-xl text-[#666]">Join the waitlist for Axon33. We're onboarding LLM partners and health systems to the private beta.</p>
          <form className="mt-6 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
            <input className="col-span-2 rounded-xl border border-[#d0d0c8] bg-white px-4 py-3 text-sm text-[#2c2c2c] placeholder:text-[#999] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/40" placeholder="you@company.com" />
            <button className="rounded-xl bg-[#FF6B35] px-4 py-3 text-sm font-medium text-white hover:shadow">Join waitlist</button>
          </form>
          <p className="mt-3 text-xs text-[#999]">By continuing you agree to our Terms and Privacy.</p>
        </div>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#d0d0c8] py-12 text-sm text-[#666]">
      <Container className="grid gap-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="relative h-7 w-7">
              <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#FF6B35] to-[#4F8CC9] opacity-90" />
              <span className="absolute inset-[2px] rounded-md bg-[#e6e6dd]" />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xs font-semibold tracking-wider text-[#FF6B35]">33</span>
            </div>
            <span className="font-semibold text-[#2c2c2c]">Axon33</span>
          </div>
          <p className="mt-3 max-w-sm text-[#666]">The secure bridge between AI and healthcare systems.</p>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <div className="mb-2 font-medium text-[#2c2c2c]">Product</div>
            <ul className="space-y-2">
              <li><a href="#features" className="hover:text-[#2c2c2c]">Features</a></li>
              <li><a href="#pricing" className="hover:text-[#2c2c2c]">Pricing</a></li>
              <li><a href="#diagram" className="hover:text-[#2c2c2c]">Bridge</a></li>
            </ul>
          </div>
          <div>
            <div className="mb-2 font-medium text-[#2c2c2c]">Company</div>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-[#2c2c2c]">Docs</a></li>
              <li><a href="#" className="hover:text-[#2c2c2c]">Status</a></li>
              <li><a href="#" className="hover:text-[#2c2c2c]">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="md:text-right">
          <p className="text-[#666]">© {new Date().getFullYear()} Axon33, Inc.</p>
        </div>
      </Container>
    </footer>
  );
}
