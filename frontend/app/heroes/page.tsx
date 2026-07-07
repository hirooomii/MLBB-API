import { getHeroes } from '@/lib/api/heroes';
import { HeroGrid } from '@/components/heroes/HeroGrid';
import { HeroFilterWrapper } from './HeroFilterWrapper';

export const metadata = {
  title: 'Heroes | MLBB Stats',
  description: 'Browse all Mobile Legends Bang Bang heroes with stats, builds, and counters.',
};

export default async function HeroesPage() {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

  if (!backendUrl) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="rounded-xl bg-yellow-500/10 border border-yellow-500/30 p-8 max-w-lg mx-auto">
          <h2 className="text-yellow-400 font-bold text-lg mb-2">Backend Not Configured</h2>
          <p className="text-gray-400 text-sm">
            Set <code className="bg-gray-800 px-1 rounded text-yellow-300">NEXT_PUBLIC_BACKEND_URL</code> in
            your <code className="bg-gray-800 px-1 rounded text-yellow-300">.env.local</code> to load hero data.
          </p>
        </div>
      </div>
    );
  }

  let heroes: Awaited<ReturnType<typeof getHeroes>>['data'] = [];
  let error: string | null = null;

  try {
    const res = await getHeroes();
    heroes = res.data ?? [];
  } catch (err) {
    error = err instanceof Error ? err.message : 'Failed to load heroes.';
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white mb-1">Heroes</h1>
        <p className="text-gray-400 text-sm">
          {heroes.length > 0 ? `${heroes.length} heroes found` : 'Browse and filter heroes'}
        </p>
      </div>

      {error ? (
        <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-6 text-center">
          <p className="text-red-400 font-medium">{error}</p>
          <p className="text-gray-500 text-sm mt-1">Make sure the backend is running and accessible.</p>
        </div>
      ) : (
        <HeroFilterWrapper initialHeroes={heroes} />
      )}
    </div>
  );
}
