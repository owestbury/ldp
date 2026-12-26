import Link from 'next/link';

const videos = [
  {
    id: 'WHC-iO125BY',
    title: 'London International Padel - 10-12 September 2027',
    label: 'Official Promo',
    description:
      'Get a first look at London International Padel 2027, hosted at Racketeer in London.',
    aspect: 'aspect-[9/16] max-w-sm mx-auto',
  },
];

export default function VideosPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white font-sans py-12 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center space-y-4 mb-14">
          <span className="inline-block bg-emerald-500/10 text-emerald-400 font-semibold text-sm px-4 py-1.5 rounded-full border border-emerald-500/20">
            Tournament Media
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Event <span className="text-emerald-400">Videos</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base">
            Watch official promos, match highlights, and updates from London Deaf Padel.
          </p>
        </div>

        {/* Videos Grid */}
        <section className="grid gap-10">
          {videos.map((video) => (
            <div
              key={video.id}
              className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6"
            >
              <div className="text-center space-y-2">
                <span className="text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  {video.label}
                </span>
                <h2 className="text-2xl font-bold">{video.title}</h2>
                <p className="text-slate-400 text-sm max-w-xl mx-auto">
                  {video.description}
                </p>
              </div>

              <div className={`relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-950 w-full ${video.aspect}`}>
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          ))}
        </section>

        {/* Bottom CTA */}
        <div className="mt-16 pt-8 border-t border-slate-800 text-center flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link
            href="/register"
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm px-6 py-3 rounded-xl transition-colors"
          >
            Register Your Team
          </Link>
          <a
            href="https://instagram.com/londondeafpadel"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-emerald-400 font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
          >
            Follow @londondeafpadel &rarr;
          </a>
        </div>
      </div>
    </main>
  );
}