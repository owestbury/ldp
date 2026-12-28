import Link from 'next/link';

const VENUE = {
  name: 'Racketeer',
  address: '55, 61 N Acton Rd, London NW10 6PH',
  phone: '07821 389179',
  website: 'https://www.racketeer.club/',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=55,+61+N+Acton+Rd,+London+NW10+6PH&output=embed',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Racketeer+55+61+N+Acton+Rd+London+NW10+6PH',
  hours: [
    'Monday – Saturday: 6:00 AM – 12:00 AM',
    'Sunday: 6:00 AM – 11:00 PM',
  ],
};

function VenueMap() {
  return (
    <div className="h-80 w-full rounded-xl overflow-hidden border border-slate-800">
      <iframe
        title="Racketeer Google Map"
        src={VENUE.mapsEmbedUrl}
        className="w-full h-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

export default function VenuePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white font-sans py-12 px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <Link href="/" className="text-emerald-400 text-sm font-medium hover:underline">
            &larr; Back to Home
          </Link>
        </div>

        <section className="bg-slate-900/90 border border-slate-800 rounded-2xl p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                Tournament Venue
              </p>
              <h1 className="text-3xl font-bold mt-1">{VENUE.name}</h1>
              <p className="text-slate-400 text-sm mt-1">{VENUE.address}</p>
            </div>
            <a
              href={VENUE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm px-4 py-2.5 rounded-lg transition-colors"
            >
              Open in Google Maps
            </a>
          </div>

          <VenueMap />

          <div className="grid sm:grid-cols-2 gap-6 pt-2 text-sm">
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-2">
              <h2 className="font-semibold text-white">Opening Hours</h2>
              <ul className="text-slate-300 space-y-1">
                {VENUE.hours.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-2">
              <h2 className="font-semibold text-white">Contact &amp; Facilities</h2>
              <p className="text-slate-300">Phone: {VENUE.phone}</p>
              <p className="text-slate-300">
                Website:{' '}
                <a
                  href={VENUE.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline"
                >
                  racketeer.club
                </a>
              </p>
              <p className="text-slate-400 text-xs pt-1">
                13 indoor panoramic courts with bar/café, pizza oven, gym, sauna, shop, and parking.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
