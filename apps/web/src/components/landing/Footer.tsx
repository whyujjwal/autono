"use client";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center">
                <span className="text-white font-bold text-xs">A</span>
              </div>
              <span className="text-white font-semibold">
                Autono<span className="text-cyan-400">CX</span>
              </span>
            </div>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Autonomous AI Workforce for Enterprise Customer Operations.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium text-white mb-4">Product</h4>
            <ul className="space-y-2">
              {["Features", "Pricing", "Integrations", "Security"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-xs text-zinc-500 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium text-white mb-4">Company</h4>
            <ul className="space-y-2">
              {["About", "Blog", "Careers", "Contact"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-xs text-zinc-500 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium text-white mb-4">Legal</h4>
            <ul className="space-y-2">
              {["Privacy", "Terms", "SOC2", "GDPR"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-xs text-zinc-500 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 text-center">
          <p className="text-xs text-zinc-600">
            &copy; {new Date().getFullYear()} AutonoCX. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
