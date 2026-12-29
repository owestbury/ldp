'use client';

import { useState } from 'react';
import Image from 'next/image';

const categories = [
  {
    id: 'men-a',
    label: 'Men Category A',
    title: 'Men Category A — Fixtures & Brackets',
    image: '/images/fixtures/menGroupA.jpeg',
    description: 'Group fixtures (30 mins), cross round, winners bracket & losers bracket.',
  },
  {
    id: 'men-b',
    label: 'Men Category B',
    title: 'Men Category B — Fixtures & Brackets',
    image: '/images/fixtures/menGroupB.jpeg',
    description: 'Group fixtures (30 mins), cross round, winners bracket & losers bracket.',
  },  
  {
    id: 'men-c',
    label: 'Men Category C',
    title: 'Men Category C — Fixtures & Brackets',
    image: '/images/fixtures/menGroupC.jpeg',
    description: 'Group fixtures (30 mins), cross round, winners bracket & losers bracket.',
  },
  {
    id: 'women-a',
    label: 'Women Category A',
    title: 'Women Category A — Fixtures & Brackets',
    image: '/images/fixtures/WomenCategory.jpeg',
    description: 'Group fixtures (30 mins), cross round, winners bracket & losers bracket.',
  },
  {
    id: 'women-b',
    label: 'Women Category B',
    title: 'Women Category B — Fixtures & Brackets',
    image: '/images/fixtures/WomenGroupB.jpeg',
    description: 'Group fixtures (30 mins), cross round, winners bracket & losers bracket.',
  },
  {
    id: 'women-c',
    label: 'Women Category C',
    title: 'Women Category C — Fixtures & Brackets',
    image: '/images/fixtures/WomenGroupC.jpeg',
    description: 'Group fixtures (30 mins), cross round, winners bracket & losers bracket.',
  },  
  {
    id: 'men-50',
    label: 'Men 50+',
    title: 'Men 50+ — Fixtures & Brackets',
    image: '/images/fixtures/50+.jpeg',
    description: 'Group fixtures (30 mins), cross round, winners bracket & losers bracket.',
  }    
];

export default function FixturesPage() {
  const [activeId, setActiveId] = useState(categories[0].id);
  const active = categories.find((c) => c.id === activeId) ?? categories[0];

  return (
    <main className="min-h-screen bg-slate-950 text-white font-sans py-12 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center space-y-4 mb-10">
          <span className="inline-block bg-emerald-500/10 text-emerald-400 font-semibold text-sm px-4 py-1.5 rounded-full border border-emerald-500/20">
            Tournament Schedule
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Match <span className="text-emerald-400">Fixtures</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base">
            Select a category below to view group fixtures, cross rounds, and knockout brackets.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((cat) => {
            const isActive = cat.id === activeId;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveId(cat.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors border ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-emerald-500/50 hover:text-emerald-400'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Active Fixture Card */}
        <section className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-bold text-emerald-400">{active.title}</h2>
              <p className="text-slate-400 text-sm">{active.description}</p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={active.image}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Open Full Size
              </a>
              <a
                href={active.image}
                download
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold px-4 py-2 rounded-lg transition-colors"
              >
                Download
              </a>
            </div>
          </div>

          <div className="bg-white rounded-xl overflow-hidden">
            <Image
              src={active.image}
              alt={active.title}
              width={1200}
              height={1697}
              className="w-full h-auto"
              priority
            />
          </div>
        </section>

        <p className="text-center text-xs text-slate-500 mt-6">
          Tie-break: 1) Matches won • 2) Sets diff • 3) Games diff • 4) Head-to-head • Referee
        </p>
      </div>
    </main>
  );
}