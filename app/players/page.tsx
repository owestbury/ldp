'use client';

import { useEffect, useMemo, useState } from 'react';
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

function isLookingForPartner(team: Team): boolean {
  const partner = team.partner?.trim().toLowerCase() ?? '';
  if (!partner || partner === '-') return true;
  return /looking\s*for\s*(a\s*)?par(t?n(er)?|n?ter)/i.test(partner);
}

export default function PlayersPage() {
  const [data, setData] = useState<PlayersResponse | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/players')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load players');
        return res.json();
      })
      .then((json: PlayersResponse) => setData(json))
      .catch(() => setError('Unable to load player registrations right now.'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    if (!data) return null;

    const categories = data.categories.map((cat) => {
      const teams = cat.teams.filter((team) => !isLookingForPartner(team));
      return {
        ...cat,
        teams,
        count: teams.length,
      };
    });

    const totalTeams = categories.reduce((sum, cat) => sum + cat.count, 0);

    return { totalTeams, categories };
  }, [data]);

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
              Teams signed up so far for London International Padel 2027.
            </p>
          </div>

          {filtered && (
            <div className="bg-slate-900 border border-emerald-500/30 rounded-xl px-5 py-3 text-center">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                Total Teams
              </p>
              <p className="text-3xl font-bold text-emerald-400">{filtered.totalTeams}</p>
            </div>
          )}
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

        {filtered && (
          <div className="space-y-6">
            {/* Summary Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {filtered.categories.map((cat) => (
                <div
                  key={cat.name}
                  className="bg-slate-900/90 border border-slate-800 rounded-xl p-4"
                >
                  <p className="text-xs text-slate-400 font-medium">{cat.name}</p>
                  <p className="text-2xl font-bold text-white mt-1">
                    {cat.count}{' '}
                    <span className="text-xs font-normal text-slate-500">
                      {cat.count === 1 ? 'team' : 'teams'}
                    </span>
                  </p>
                </div>
              ))}
            </div>

            {/* Detailed Tables per Category */}
            {filtered.categories.map((cat) => (
              <section
                key={cat.name}
                className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden"
              >
                <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
                  <h2 className="font-bold text-lg text-white">{cat.name}</h2>
                  <span className="text-xs font-semibold bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    {cat.count} {cat.count === 1 ? 'Team' : 'Teams'}
                  </span>
                </div>

                {cat.teams.length === 0 ? (
                  <p className="px-6 py-6 text-sm text-slate-500">
                    No teams registered in this category yet.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-950/60 text-slate-400 text-xs uppercase tracking-wider">
                        <tr>
                          <th className="px-6 py-3">#</th>
                          <th className="px-6 py-3">Team Captain</th>
                          <th className="px-6 py-3">Partner</th>
                          <th className="px-6 py-3">Country</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60">
                        {cat.teams.map((team, idx) => (
                          <tr key={`${team.captain}-${team.partner}-${idx}`} className="hover:bg-slate-800/30">
                            <td className="px-6 py-3 text-slate-500">{idx + 1}</td>
                            <td className="px-6 py-3 font-medium text-white">
                              {team.captain || '-'}
                            </td>
                            <td className="px-6 py-3 text-slate-300">
                              {team.partner || '-'}
                            </td>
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
            ))}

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
