export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] flex flex-col items-center px-4 py-16">

      {/* Hero */}
      <section className="max-w-2xl w-full text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Crowdsourced VPN Intelligence
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Know Which VPNs Actually Work
          <span className="text-[#58a6ff]"> In Your Region</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8">
          Real users submit live test results for VPN providers and configurations against government and corporate blocks. Get reliability scores, bypass recommendations, and alerts — before you need them.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start for $19/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn More
          </a>
        </div>
        <div className="mt-10 grid grid-cols-3 gap-6 text-center">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-4">
            <div className="text-2xl font-bold text-[#58a6ff]">40+</div>
            <div className="text-xs text-[#8b949e] mt-1">VPN Providers Tracked</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-4">
            <div className="text-2xl font-bold text-[#58a6ff]">80+</div>
            <div className="text-xs text-[#8b949e] mt-1">Regions Covered</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-4">
            <div className="text-2xl font-bold text-[#58a6ff]">Live</div>
            <div className="text-xs text-[#8b949e] mt-1">Crowdsourced Data</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm w-full mb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <div className="text-xs font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">Pro Access</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-6">per month, cancel anytime</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Full access to all regional bypass scores",
              "Submit & validate VPN test results",
              "Real-time block alerts for your region",
              "Protocol & obfuscation recommendations",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-base"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl w-full mb-10">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "How is the bypass data collected?",
              a: "Subscribers submit anonymized test results directly from their devices — including VPN provider, protocol, obfuscation method, region, and whether the connection succeeded. We aggregate and score this data continuously."
            },
            {
              q: "Which regions and blocking methods are covered?",
              a: "We cover 80+ countries including high-censorship regions. Blocking methods tracked include deep packet inspection (DPI), IP blacklisting, DNS poisoning, and SNI-based filtering."
            },
            {
              q: "Is my data private when I submit test results?",
              a: "Yes. Submissions are anonymized — we never store your IP address or account details alongside test results. Only the VPN configuration, region, and outcome are recorded."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-[#8b949e] text-xs text-center mt-8">
        &copy; {new Date().getFullYear()} VPN Bypass Tester. All rights reserved.
      </footer>
    </main>
  );
}
