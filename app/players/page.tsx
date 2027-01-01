'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Team = {
  captain: string;
  partner: string;
  country: string;
};

type CategoryData = {
  name: string;
  count: number;
  teams: Team[];
};

type PlayersResponse = {
  totalTeams: number;
  categories: CategoryData[];
};

export default function PlayersPage() {
  const [data, setData] = useState<PlayersResponse | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/register')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load players');
        return res.json();
      })
      .then((json: PlayersResponse) => setData(json))
      .catch(() => setError('Unable to load player registrations right now.'))
      .finally(() => setLoading(false));
  }, []);

  const lookingForPartnerCat = data?.categories.find(
    (c) => c.name === 'Looking for Partner'
  );
  const teamCategories = data?.categories.filter(
    (c) => c.name !== 'Looking for Partner'
  );
  const totalPairedTeams =
    teamCategories?.reduce((sum, cat) => sum + cat.count, 0) ?? 0;

  return (
    <main className="min-h-screen bg-slate-950 text-white font-sans py-12 px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <Link href="/" className="text-emerald-400 text-sm font-medium hover:underline">
            &larr; Back to Home
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <span className="inline-block bg-emerald-500/10 text-emerald-400 font-semibold text-xs px-3 py-1 rounded-full border border-emerald-500/20 mb-3">
              Live Entry List
            </span>
            <h1 className="text-3xl font-bold">Registered Players</h1>
            <p className="text-slate-400 text-sm mt-1">
              Confirmed entries so far for London International Padel 2027.
            </p>
          </div>

          {/* {data && (
            <div className="flex gap-3">
              <div className="bg-slate-900 border border-emerald-500/30 rounded-xl px-5 py-3 text-center">
                <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                  Total Teams
                </p>
                <p className="text-3xl font-bold text-emerald-400">{totalPairedTeams}</p>
              </div>
              {lookingForPartnerCat && lookingForPartnerCat.count > 0 && (
                <div className="bg-slate-900 border border-amber-500/30 rounded-xl px-5 py-3 text-center">
                  <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                    Solo Players
                  </p>
                  <p className="text-3xl font-bold text-amber-400">
                    {lookingForPartnerCat.count}
                  </p>
                </div>
              )}
            </div>
          )} */}
        </div>

        {loading && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-slate-400">
            Loading live entries...
          </div>
        )}

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl p-6 text-center text-sm">
            {error}
          </div>
        )}

        {data && (
          <div className="space-y-6">
            {/* Summary Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {data.categories.map((cat) => {
                const isSolo = cat.name === 'Looking for Partner';
                return (
                  <div
                    key={cat.name}
                    className={`bg-slate-900/90 border rounded-xl p-4 ${
                      isSolo ? 'border-amber-500/30' : 'border-slate-800'
                    }`}
                  >
                    <p className="text-xs text-slate-400 font-medium">{cat.name}</p>
                    <p className="text-2xl font-bold text-white mt-1">
                      {cat.count}{' '}
                      <span className="text-xs font-normal text-slate-500">
                        {isSolo
                          ? cat.count === 1
                            ? 'player'
                            : 'players'
                          : cat.count === 1
                            ? 'team'
                            : 'teams'}
                      </span>
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Detailed Tables per Category */}
            {data.categories.map((cat) => {
              const isSolo = cat.name === 'Looking for Partner';
              return (
                <section
                  key={cat.name}
                  className={`bg-slate-900/90 border rounded-2xl overflow-hidden ${
                    isSolo ? 'border-amber-500/30' : 'border-slate-800'
                  }`}
                >
                  <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
                    <h2 className="font-bold text-lg text-white">{cat.name}</h2>
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                        isSolo
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                          : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      }`}
                    >
                      {cat.count}{' '}
                      {isSolo
                        ? cat.count === 1
                          ? 'Player'
                          : 'Players'
                        : cat.count === 1
                          ? 'Team'
                          : 'Teams'}
                    </span>
                  </div>

                  {cat.teams.length === 0 ? (
                    <p className="px-6 py-6 text-sm text-slate-500">
                      {isSolo
                        ? 'No solo players looking for a partner right now.'
                        : 'No confirmed teams in this category yet.'}
                    </p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-slate-950/60 text-slate-400 text-xs uppercase tracking-wider">
                          <tr>
                            <th className="px-6 py-3">#</th>
                            <th className="px-6 py-3">
                              {isSolo ? 'Player Name' : 'Team Captain'}
                            </th>
                            {!isSolo && <th className="px-6 py-3">Partner</th>}
                            <th className="px-6 py-3">Country</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60">
                          {cat.teams.map((team, idx) => (
                            <tr key={idx} className="hover:bg-slate-800/30">
                              <td className="px-6 py-3 text-slate-500">{idx + 1}</td>
                              <td className="px-6 py-3 font-medium text-white">
                                {team.captain || '-'}
                              </td>
                              {!isSolo && (
                                <td className="px-6 py-3 text-slate-300">
                                  {team.partner || '-'}
                                </td>
                              )}
                              <td className="px-6 py-3 text-emerald-400">
                                {team.country || '-'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              );
            })}

            <div className="text-center pt-4">
              <Link
                href="/register"
                className="inline-block bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-6 py-3 rounded-lg transition-colors"
              >
                Register Your Team
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
