import Link from 'next/link';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/register', label: 'Register' },
  { href: '/venue', label: 'Venue & Hotels' },
  { href: '/volunteer', label: 'Volunteer' },
  { href: '/players', label: 'Players' },
  { href: '/contact', label: 'Contact' },
];

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://instagram.com/londondeafpadel',
  },
  {
    label: 'Telegram',
    href: 'https://t.me/YOUR_TELEGRAM_USERNAME',
  },
  {
    label: 'Email',
    href: 'mailto:hello@londondeafpadel.uk',
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 text-sm">
      <div className="max-w-5xl mx-auto px-6 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-8">
          {/* Brand */}
          <div className="space-y-2 max-w-xs">
            <p className="text-white font-bold text-base tracking-tight">
              London Deaf Padel
            </p>
            <p className="text-xs leading-relaxed text-slate-400">
              London International Padel 2027 &bull; 10–12 September 2027
              <br />
              Racketeer, North Acton, London NW10 6PH
            </p>
          </div>

          {/* Menu */}
          <nav aria-label="Footer navigation" className="space-y-2">
            <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
              Menu
            </p>
            <ul className="flex flex-wrap sm:flex-col gap-x-5 gap-y-1.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-emerald-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social & Contact */}
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
              Connect
            </p>
            <ul className="flex flex-wrap sm:flex-col gap-x-5 gap-y-1.5">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={
                      social.href.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="hover:text-emerald-400 transition-colors"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
          <p>&copy; 2027 London Deaf Padel. All rights reserved.</p>

          <p>
            Questions?{' '}
            <a
              href="mailto:hello@londondeafpadel.uk"
              className="text-emerald-400 hover:underline"
            >
              hello@londondeafpadel.uk
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
