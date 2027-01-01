'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function RegisterPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [lookingForPartner, setLookingForPartner] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [partner, setPartner] = useState('');
  const [country, setCountry] = useState('');
  const [category, setCategory] = useState('group-a-mens');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setErrorMsg('');

    const payload = {
      name: name.trim(),
      email: email.trim(),
      category,
      partner: lookingForPartner ? 'Looking for Partner' : partner.trim(),
      country: country.trim(),
      lookingForPartner,
    };

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);

      if (response.ok && result?.ok !== false) {
        setSubmitted(true);
      } else {
        setErrorMsg(result?.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error(error);
      setErrorMsg('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white font-sans py-12 px-6 relative">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/95 to-slate-950 z-0 pointer-events-none" />

      <div className="max-w-xl mx-auto relative z-10">
        <div className="mb-8 flex items-center justify-between">
          <Link href="/" className="text-emerald-400 text-sm font-medium hover:underline">
            &larr; Back to Home
          </Link>
          {/* <Link href="/players" className="text-slate-400 text-sm hover:text-emerald-400 transition-colors">
            View Registered Players &rarr;
          </Link> */}
        </div>

        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-8 shadow-2xl">
          <h1 className="text-2xl font-bold mb-2">London 10-12 September 2027 - Tournament Registration</h1>
          <p className="text-slate-400 text-sm mb-6">
            Enter your team details below to secure your entry for London International Padel 2027.
          </p>

          {submitted ? (
            <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-6 rounded-xl text-center space-y-3">
              <h3 className="font-bold text-lg">You&apos;re Registered!</h3>
              <p className="text-sm text-slate-300">
                We have sent a confirmation email with tournament and payment details.
              </p>
              {lookingForPartner && (
                <p className="text-xs text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2">
                  You&apos;ve been added to the <strong>Looking for Partner</strong> list under your selected category.
                </p>
              )}
              <div className="pt-3 flex items-center justify-center gap-3">
                <Link
                  href="/players"
                  className="text-xs bg-slate-800 hover:bg-slate-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
                >
                  View Players List
                </Link>
                <Link
                  href="/"
                  className="text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-4 py-2 rounded-lg transition-colors"
                >
                  Return Home
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg px-4 py-3">
                  {errorMsg}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Team Captain / Player Name</label>
                <input
                  required
                  name="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Email Address</label>
                <input
                  required
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm text-emerald-400 font-medium mb-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={lookingForPartner}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      setLookingForPartner(checked);
                      setPartner(checked ? 'Looking for Partner' : '');
                    }}
                    className="w-4 h-4 rounded border-slate-700 bg-slate-950 accent-emerald-500"
                  />
                  I don&apos;t have a partner yet (add me to the Looking for Partner list)
                </label>

                <label className="block text-sm font-medium text-slate-300 mb-1">
                  Partner Name {lookingForPartner ? '(Optional)' : ''}
                </label>
                <input
                  required={!lookingForPartner}
                  disabled={lookingForPartner}
                  name="partner"
                  type="text"
                  value={partner}
                  onChange={(e) => setPartner(e.target.value)}
                  placeholder={lookingForPartner ? 'Listed as Looking for Partner' : 'Jane Smith'}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 disabled:opacity-50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Country</label>
                <input
                  required
                  name="country"
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="e.g. United Kingdom, Spain, France"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Tournament Category</label>
                <select
                  name="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                >
                  <optgroup label="Group A (Advanced / Competitive)">
                    <option value="group-a-mens">Group A: Men (16 pairs max)</option>
                    <option value="group-a-womens">Group A: Women (8 pairs max)</option>
                  </optgroup>
                  <optgroup label="Group B (Intermediate)">
                    <option value="group-b-mens">Group B: Men (16 pairs max)</option>
                    <option value="group-b-womens">Group B: Women (8 pairs max)</option>
                  </optgroup>
                  <optgroup label="Group C (Improver / Recreational)">
                    <option value="group-c-mens">Group C: Men (16 pairs max)</option>
                    <option value="group-c-womens">Group C: Women (8 pairs max)</option>
                  </optgroup>
                  <optgroup label="Masters Category">
                    <option value="over-50s-mens">Over-50s (50+): Men (16 pairs max)</option>
                  </optgroup>
                </select>
              </div>

              <button
                disabled={loading}
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
              >
                {loading ? 'Processing...' : 'Complete Registration'}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
