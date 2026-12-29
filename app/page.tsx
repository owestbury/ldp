import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white font-sans selection:bg-emerald-500 selection:text-black relative">
      {/* Background Image with Dark Gradient Overlay */}
<div
  className="absolute inset-0 bg-cover bg-center z-0 opacity-40 pointer-events-none"
  style={{ backgroundImage: `url('/images/london-bg.jpg')` }}
/>
<div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/80 to-slate-950 z-0 pointer-events-none" />
      {/* Content Container (z-10 ensures it sits above background) */}
      <div className="relative z-10">

        {/* Hero Section with Embedded YouTube Video */}
        <section className="relative overflow-hidden py-16 px-6 text-center">
          <div className="max-w-4xl mx-auto space-y-6">
            <span className="inline-block bg-emerald-500/10 text-emerald-400 font-semibold text-sm px-4 py-1.5 rounded-full border border-emerald-500/20 backdrop-blur-sm">
              London International Padel 2027
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
              Welcome to <span className="text-emerald-400">London International Padel 2027</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Join Deaf padel players from across the UK and Europe for three days of competitive padel, community, and evening socials in London. Hosted at Racketeer, featuring 13 indoor panoramic courts, this tournament brings together players of all levels in a welcoming, Deaf-led environment.
            </p>

            {/* Embedded YouTube Video Container */}
            <div className="pt-6 flex justify-center">
              <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-900/90 w-full max-w-sm aspect-[9/16]">
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/WHC-iO125BY"
                  title="London International Padel - 10-12 September 2027"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/register"
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-base px-8 py-4 rounded-xl transition-colors shadow-lg shadow-emerald-500/10"
              >
                Secure Your Team Slot
              </Link>
              <Link
                href="/venue"
                className="bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-white font-bold text-base px-8 py-4 rounded-xl transition-colors backdrop-blur-sm"
              >
                View Venue Info
              </Link>
            </div>
          </div>
        </section>

        {/* Location Details Banner */}
        <section className="max-w-6xl mx-auto px-6 mb-16">
          <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl">
            <div className="space-y-2">
              <span className="text-emerald-400 text-xs font-bold uppercase tracking-wider">Tournament Host Location</span>
              <h3 className="text-2xl font-bold">Racketeer, London</h3>
              <p className="text-slate-400 text-sm">55, 61 N Acton Rd, London NW10 6PH</p>
              <p className="text-xs text-slate-400">Featuring 13 indoor panoramic courts</p>
            </div>
            <a
              href="https://www.racketeer.club"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-950 hover:bg-slate-800 border border-slate-700 text-emerald-400 font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
            >
              Visit Venue Website &rarr;
            </a>
          </div>
        </section>

        {/* Tournament Categories Section */}
        <section className="py-16 px-6 max-w-6xl mx-auto border-t border-slate-800/60">
          <h2 className="text-3xl font-bold mb-8 text-center">Tournament Categories</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 p-6 rounded-2xl space-y-3">
              <span className="text-emerald-400 font-bold text-xs uppercase">Group A</span>
              <h3 className="font-bold text-lg">Advanced / Competitive</h3>
              <ul className="text-slate-400 text-sm space-y-1">
                <li>• Men - 16 pairs</li>
                <li>• Women - 8 pairs</li>
              </ul>
            </div>
            <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 p-6 rounded-2xl space-y-3">
              <span className="text-emerald-400 font-bold text-xs uppercase">Group B</span>
              <h3 className="font-bold text-lg">Intermediate</h3>
              <ul className="text-slate-400 text-sm space-y-1">
                <li>• Men - 16 pairs</li>
                <li>• Women - 8 pairs</li>
              </ul>
            </div>
            <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 p-6 rounded-2xl space-y-3">
              <span className="text-emerald-400 font-bold text-xs uppercase">Group C</span>
              <h3 className="font-bold text-lg">Improver / Recreational</h3>
              <ul className="text-slate-400 text-sm space-y-1">
                <li>• Men - 16 pairs</li>
                <li>• Women - 8 pairs</li>
              </ul>
            </div>
            <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 p-6 rounded-2xl space-y-3">
              <span className="text-emerald-400 font-bold text-xs uppercase">Masters</span>
              <h3 className="font-bold text-lg">Over-50s (50+)</h3>
              <ul className="text-slate-400 text-sm space-y-1">
                <li>• Men - 16 pairs</li>
              </ul>
            </div>
          </div>
        </section>

        {/* What’s Included & Important Information */}
        <section className="py-16 px-6 max-w-6xl mx-auto border-t border-slate-800/60 grid md:grid-cols-2 gap-12 pb-24">
          <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 p-8 rounded-2xl space-y-4">
            <h3 className="text-2xl font-bold text-emerald-400">What’s Included</h3>
            <ul className="space-y-3 text-slate-300 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">✓</span> Entry into your selected tournament division
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">✓</span> Guaranteed court time and group-stage matches across 13 indoor panoramic courts
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">✓</span> Access to the evening social & live DJ (final package details to be confirmed)
              </li>
            </ul>
          </div>

          <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 p-8 rounded-2xl space-y-4">
            <h3 className="text-2xl font-bold text-emerald-400">Important Information</h3>
            <ul className="space-y-3 text-slate-300 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">•</span> <strong>Format:</strong> Doubles (Pairs). Both players must register.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">•</span> <strong>Volunteers:</strong> Not playing but want to be part of the event? Please contact us.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">•</span> <strong>Updates:</strong> Follow us on Instagram <a href="https://instagram.com/londondeafpadel" target="_blank" rel="noopener noreferrer" className="text-emerald-400 underline">@londondeafpadel</a> for schedule releases, draw announcements, and travel tips.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">•</span> <strong>Updates:</strong> Join us on Telegram <a href="https://t.me/LDP2027" target="_blank" rel="noopener noreferrer" className="text-emerald-400 underline">Telegram</a> for schedule releases, draw announcements, and travel tips.
              </li>
              
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
