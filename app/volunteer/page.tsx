'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function VolunteerPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      role: formData.get('role'),
      message: formData.get('message'),
    };

    try {
      const response = await fetch('/api/volunteer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error(error);
      alert('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white font-sans py-12 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/95 to-slate-950 z-0 pointer-events-none" />

      <div className="max-w-xl mx-auto relative z-10">
        <div className="mb-8">
          <Link href="/" className="text-emerald-400 text-sm font-medium hover:underline">
            &larr; Back to Home
          </Link>
        </div>

        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-8 shadow-2xl">
          <span className="inline-block bg-emerald-500/10 text-emerald-400 font-semibold text-xs px-3 py-1 rounded-full border border-emerald-500/20 mb-3">
            Join the Crew
          </span>
          <h1 className="text-2xl font-bold mb-2">Volunteer & Contact Sign-Up</h1>
          <p className="text-slate-400 text-sm mb-6">
            Not playing but want to be part of London International Padel 2027? Register as a volunteer below!
          </p>

          {submitted ? (
            <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-6 rounded-xl text-center space-y-2">
              <h3 className="font-bold text-lg">Thank You!</h3>
              <p className="text-sm text-slate-300">Your volunteer registration has been received. We've sent a confirmation email to your inbox.</p>
              <div className="pt-4">
                <Link href="/" className="text-xs bg-emerald-500 text-slate-950 font-bold px-4 py-2 rounded-lg">
                  Return Home
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Full Name</label>
                <input
                  required
                  name="name"
                  type="text"
                  placeholder="Jane Smith"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Email Address</label>
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="jane@example.com"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Preferred Volunteer Role</label>
                <select
                  name="role"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="court-assistant">Court Assistant / Scorer</option>
                  <option value="welcome-desk">Welcome Desk & Registration</option>
                  <option value="social-media">Media & Content Creator</option>
                  <option value="general-help">General Event Support</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Message / Questions (Optional)</label>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Tell us about your availability or any experience..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                ></textarea>
              </div>

              <button
                disabled={loading}
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Register as Volunteer'}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
