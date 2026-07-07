import Link from 'next/link';
import { Sword, BarChart2, Users, Trophy } from 'lucide-react';

const features = [
  {
    href: '/heroes',
    icon: Sword,
    title: 'Heroes',
    description:
      'Browse all MLBB heroes with detailed stats, skills, builds, counters, and synergies.',
    color: 'text-yellow-400',
    borderColor: 'border-yellow-500/30 hover:border-yellow-500/60',
    bgColor: 'bg-yellow-500/10',
  },
  {
    href: '/tier-list',
    icon: BarChart2,
    title: 'Tier List',
    description:
      'See the current meta tier list ranked S through D based on win rates and pick rates.',
    color: 'text-orange-400',
    borderColor: 'border-orange-500/30 hover:border-orange-500/60',
    bgColor: 'bg-orange-500/10',
  },
  {
    href: '/players',
    icon: Users,
    title: 'Players',
    description:
      'Look up any player profile, their rank, win rate, and most played heroes.',
    color: 'text-blue-400',
    borderColor: 'border-blue-500/30 hover:border-blue-500/60',
    bgColor: 'bg-blue-500/10',
  },
];

const mockMatches = [
  { id: 1, teamA: 'ONIC Esports', teamB: 'RRQ Hoshi', scoreA: 3, scoreB: 1, date: 'Jun 28, 2025' },
  { id: 2, teamA: 'Echo', teamB: 'Blacklist', scoreA: 2, scoreB: 3, date: 'Jun 27, 2025' },
  { id: 3, teamA: 'EVOS Legends', teamB: 'Alter Ego', scoreA: 3, scoreB: 0, date: 'Jun 26, 2025' },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero section */}
      <section className="relative bg-gradient-to-b from-gray-900 to-gray-950 py-20 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-900/20 via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4">
            <span className="text-yellow-400">MLBB</span> Stats
          </h1>
          <p className="text-gray-400 text-lg sm:text-xl mb-8 max-w-xl mx-auto">
            The most comprehensive Mobile Legends Bang Bang statistics platform. Hero guides,
            tier lists, player profiles, and tournament results — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/heroes"
              className="px-8 py-3 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold text-sm transition-colors"
            >
              Browse Heroes
            </Link>
            <Link
              href="/tier-list"
              className="px-8 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-100 font-bold text-sm border border-gray-700 transition-colors"
            >
              View Tier List
            </Link>
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <h2 className="text-2xl font-bold text-white mb-8 text-center">Explore</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <Link
                key={f.href}
                href={f.href}
                className={`group rounded-2xl bg-gray-800 border ${f.borderColor} p-6 flex flex-col gap-4 transition-all duration-200 hover:shadow-lg`}
              >
                <div className={`w-12 h-12 rounded-xl ${f.bgColor} flex items-center justify-center`}>
                  <Icon className={f.color} size={24} />
                </div>
                <div>
                  <h3 className={`text-lg font-bold mb-1 ${f.color}`}>{f.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{f.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Latest Matches placeholder */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Trophy className="text-yellow-400" size={22} />
            Latest Matches
          </h2>
          <Link href="/tournaments" className="text-sm text-yellow-400 hover:text-yellow-300 transition-colors">
            View all &rarr;
          </Link>
        </div>
        <div className="space-y-3">
          {mockMatches.map((m) => (
            <div
              key={m.id}
              className="rounded-xl bg-gray-800 border border-gray-700/50 p-4 flex items-center justify-between gap-4"
            >
              <span className="flex-1 text-gray-200 font-medium text-sm text-right">{m.teamA}</span>
              <div className="text-center shrink-0">
                <span className="text-white font-bold tabular-nums">
                  {m.scoreA} <span className="text-gray-500">-</span> {m.scoreB}
                </span>
                <p className="text-xs text-gray-500 mt-0.5">{m.date}</p>
              </div>
              <span className="flex-1 text-gray-200 font-medium text-sm">{m.teamB}</span>
            </div>
          ))}
        </div>
        <p className="text-center text-gray-600 text-xs mt-4">
          Sample data — connect backend for live matches
        </p>
      </section>
    </div>
  );
}
