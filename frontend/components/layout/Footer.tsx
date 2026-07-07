import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            &copy; 2025 MLBB Stats. Not affiliated with Moonton.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <Link href="/heroes" className="hover:text-yellow-400 transition-colors">
              Heroes
            </Link>
            <Link href="/tier-list" className="hover:text-yellow-400 transition-colors">
              Tier List
            </Link>
            <Link href="/players" className="hover:text-yellow-400 transition-colors">
              Players
            </Link>
            <Link href="/tournaments" className="hover:text-yellow-400 transition-colors">
              Tournaments
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
