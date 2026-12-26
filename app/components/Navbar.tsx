'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const pathname = usePathname();

    const navLinkClass = (href: string) =>
        `text-sm font-medium transition-colors hidden sm:block ${pathname === href
            ? 'text-emerald-400'
            : 'text-slate-300 hover:text-emerald-400'
        }`;

    return (
        <header className="border-b border-slate-800/80 backdrop-blur-md">
            <nav
                aria-label="Primary"
                className="px-6 py-4 flex justify-between items-center max-w-6xl mx-auto"
            >
                <Link
                    href="/"
                    className="flex items-center gap-3 font-extrabold text-xl tracking-wider text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                    <Image
                        src="/images/logo.jpg"
                        alt="London Deaf Padel logo"
                        width={40}
                        height={40}
                        className="rounded-lg object-cover"
                        priority
                    />
                    <span>LONDON DEAF PADEL</span>
                </Link>
                <div className="flex items-center gap-4">
                    <Link href="/venue" className={navLinkClass('/venue')}>
                        Venue & Hotels
                    </Link>
                    <Link href="/videos" className={navLinkClass('/videos')}>
                        Videos
                    </Link>
                    <Link href="/volunteer" className={navLinkClass('/volunteer')}>
                        Volunteers
                    </Link>
                    <Link href="/fixtures" className={navLinkClass('/fixtures')}>
                        Fixtures
                    </Link>                    
                    <Link
                        href="/register"
                        className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm px-5 py-2.5 rounded-lg transition-colors"
                    >
                        Register Now
                    </Link>

                </div>
            </nav>
        </header>
    );
}