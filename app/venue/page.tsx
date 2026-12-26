import Link from 'next/link';

export default function VenuePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white font-sans selection:bg-emerald-500 selection:text-black">
      <div className="max-w-4xl mx-auto py-12 px-6">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="inline-block bg-emerald-500/10 text-emerald-400 font-semibold text-sm px-4 py-1.5 rounded-full border border-emerald-500/20">
            Official Guide 2026
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Venue & <span className="text-emerald-400">Accommodations</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base">
            Everything you need to know about the tournament arena, transport options, and discounted player hotels.
          </p>
        </div>

        {/* Venue Information Section */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-12 shadow-2xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-emerald-400">The Arena</h2>
              <h3 className="text-xl font-semibold">Central Padel Club & Exhibition Center</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Featuring 8 state-of-the-art WPT-standard panoramic glass courts, professional LED lighting, player lounges, and seating capacity for over 1,500 spectators.
              </p>
              <div className="text-slate-400 text-xs space-y-1 pt-2">
                <p>📍 <strong className="text-white">Address:</strong> Racket Boulevard 42, European District</p>
                <p>🚇 <strong className="text-white">Transit:</strong> 5 mins walk from Central Metro Station</p>
              </div>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 text-center space-y-3">
              <span className="text-4xl">🏆</span>
              <h4 className="font-bold text-lg">Live Streaming Setup</h4>
              <p className="text-xs text-slate-400">
                All championship matches will be broadcasted live with professional multi-camera setups.
              </p>
            </div>
          </div>
        </section>

        {/* Local Hotels Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold">Partnered Hotels & Lodging</h2>
          <p className="text-slate-400 text-sm">
            We have secured special tournament rates for competing pairs and visiting fans. Mention code <strong className="text-emerald-400 font-mono">RACKETEER26</strong> when booking.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Hotel 1 */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg">Grand Arena Hotel</h3>
                  <span className="bg-emerald-500/10 text-emerald-400 text-xs px-2.5 py-1 rounded-md font-semibold">Official Partner</span>
                </div>
                <p className="text-xs text-emerald-400 font-medium mb-3">📍 200m from tournament venue</p>
                <p className="text-slate-300 text-sm">
                  Luxurious 4-star hotel with complimentary breakfast, high-speed Wi-Fi, and recovery spa facilities for players.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                <span className="text-sm font-bold text-slate-200">From €110 / night</span>
                <a
                  href="https://example.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold px-4 py-2 rounded-lg transition-colors"
                >
                  Book with Code
                </a>
              </div>
            </div>

            {/* Hotel 2 */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg">City View Suites</h3>
                  <span className="bg-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded-md font-semibold">Budget Friendly</span>
                </div>
                <p className="text-xs text-emerald-400 font-medium mb-3">📍 10 mins via direct tram</p>
                <p className="text-slate-300 text-sm">
                  Modern apartments equipped with kitchenettes, ideal for team groups and longer stays during the tournament week.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                <span className="text-sm font-bold text-slate-200">From €75 / night</span>
                <a
                  href="https://example.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold px-4 py-2 rounded-lg transition-colors"
                >
                  Book with Code
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Navigation */}
        <div className="mt-16 pt-8 border-t border-slate-800 text-center flex justify-center gap-6">
          <Link href="/register" className="text-emerald-400 text-sm font-semibold hover:underline">
            &rarr; Register your team now
          </Link>
        </div>
      </div>
    </main>
  );
}