'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      type: 'contact',
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
    };

    try {
      const response = await fetch('/api/register', {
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
            Get in Touch
          </span>
          <h1 className="text-2xl font-bold mb-2">Contact Us</h1>
          <p className="text-slate-400 text-sm mb-6">
            Have a question about London International Padel 2027, team changes, or sponsorships? Send us a message below or email{' '}
            <a href="mailto:hello@londondeafpadel.uk" className="text-emerald-400 hover:underline">
              hello@londondeafpadel.uk
            </a>
            .
          </p>

          {submitted ? (
            <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-6 rounded-xl text-center space-y-2">
              <h3 className="font-bold text-lg">Message Sent!</h3>
              <p className="text-sm text-slate-300">
                Thanks for reaching out. We&apos;ve sent a confirmation to your inbox and will reply soon.
              </p>
              <div className="pt-4">
                <Link href="/" className="text-xs bg-emerald-500 text-slate-950 font-bold px-4 py-2 rounded-lg">
                  Return Home
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Full Name</label>
                  <input
                    required
                    name="name"
                    type="text"
                    placeholder="Alex Morgan"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Email Address</label>
                  <input
                    required
                    name="email"
                    type="email"
                    placeholder="alex@example.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Subject</label>
                <select
                  name="subject"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="General Enquiry">General Enquiry</option>
                  <option value="Registration / Team Change">Registration / Team Change</option>
                  <option value="Payment Question">Payment Question</option>
                  <option value="Sponsorship / Partnership">Sponsorship / Partnership</option>
                  <option value="Press / Media">Press / Media</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Message</label>
                <textarea
                  required
                  name="message"
                  rows={4}
                  placeholder="How can we help?"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                ></textarea>
              </div>

              <button
                disabled={loading}
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
