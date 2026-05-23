export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For CTOs &amp; Project Managers
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Verify Contractor Time Logs Against{" "}
          <span className="text-[#58a6ff]">Actual Work</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Cross-reference contractor time entries with Git commits, Slack activity, and other work indicators. AI-powered analysis flags billing discrepancies with confidence scores — automatically.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Verifying — $18/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required to connect integrations. Cancel anytime.</p>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {["GitHub & GitLab", "Slack Activity", "Webhook Ingestion", "AI Confidence Scores", "Discrepancy Reports"].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#30363d] text-[#8b949e] text-sm px-4 py-1.5 rounded-full">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$18<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-[#6e7681] text-sm mb-6">Everything you need to audit contractor billing</p>
          <ul className="text-left space-y-3 mb-8 text-sm text-[#c9d1d9]">
            {[
              "Unlimited contractor profiles",
              "GitHub, GitLab & Slack integrations",
              "AI-powered discrepancy detection",
              "Confidence scores per time entry",
              "Weekly digest reports",
              "Webhook-based real-time sync"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the verification work?</h3>
            <p className="text-[#8b949e] text-sm">We connect to your Git providers and Slack via OAuth and webhooks, then use AI to compare timestamps and activity patterns against submitted time logs. Each entry receives a confidence score indicating how well the claimed hours align with actual work evidence.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Do contractors know they&apos;re being monitored?</h3>
            <p className="text-[#8b949e] text-sm">We only access data from repositories and channels your organization already owns. We recommend being transparent with contractors — the tool is designed to build trust through verifiable records, not covert surveillance.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What if a contractor works offline or in other tools?</h3>
            <p className="text-[#8b949e] text-sm">The AI accounts for offline work patterns and flags only statistically significant gaps. You can also add custom webhook sources — Jira, Linear, Notion, and more — to broaden the evidence base before any discrepancy is flagged.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-[#6e7681] text-sm">
        &copy; {new Date().getFullYear()} Contractor Time Billing Verifier. All rights reserved.
      </footer>
    </main>
  );
}
