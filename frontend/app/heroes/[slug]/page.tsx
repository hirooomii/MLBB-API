import { getHero, getHeroBuilds, getHeroCounters } from '@/lib/api/heroes';
import { Badge } from '@/components/ui/Badge';
import { formatRate, getTierColor, getTierBg, cn } from '@/lib/utils';
import type { HeroBaseStats } from '@/lib/types/hero';
import type { Metadata } from 'next';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `${slug.replace(/-/g, ' ')} | MLBB Stats`,
  };
}

const STAT_LABELS: Record<keyof HeroBaseStats, string> = {
  hp: 'HP',
  hp_regen: 'HP Regen',
  mana: 'Mana',
  mana_regen: 'Mana Regen',
  physical_atk: 'Physical ATK',
  magic_power: 'Magic Power',
  armor: 'Armor',
  magic_resist: 'Magic Resist',
  attack_spd: 'Attack Speed',
  move_spd: 'Movement Speed',
};

export default async function HeroDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

  if (!backendUrl) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="rounded-xl bg-yellow-500/10 border border-yellow-500/30 p-8">
          <h2 className="text-yellow-400 font-bold text-lg mb-2">Backend Not Configured</h2>
          <p className="text-gray-400 text-sm">
            Set <code className="bg-gray-800 px-1 rounded text-yellow-300">NEXT_PUBLIC_BACKEND_URL</code> to load hero details.
          </p>
        </div>
      </div>
    );
  }

  const [heroRes, buildsRes, countersRes] = await Promise.allSettled([
    getHero(slug),
    getHeroBuilds(slug),
    getHeroCounters(slug),
  ]);

  if (heroRes.status === 'rejected') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-8">
          <h2 className="text-red-400 font-bold text-lg mb-2">Hero Not Found</h2>
          <p className="text-gray-400 text-sm">
            Could not load hero &quot;{slug}&quot;. It may not exist or the backend is unavailable.
          </p>
        </div>
      </div>
    );
  }

  // Unwrap: backend returns { status, data: {...hero} }
  // Guard against stale double-nested cache: { data: { data: {...} } }
  const raw = heroRes.value.data as Record<string, unknown>;
  const hero = ('name' in raw ? raw : (raw.data as Record<string, unknown>)) as typeof heroRes.value.data;
  const builds = buildsRes.status === 'fulfilled' ? buildsRes.value.data : [];
  const counters = countersRes.status === 'fulfilled' ? countersRes.value.data : [];

  const counterList = counters.filter((c) => c.relation_type === 'counter_to');
  const counteredByList = counters.filter((c) => c.relation_type === 'countered_by');
  const synergyList = counters.filter((c) => c.relation_type === 'synergy');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Hero header */}
      <section className="flex flex-col sm:flex-row gap-6">
        {/* Portrait */}
        <div className="shrink-0">
          <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden bg-gray-800 border border-gray-700">
            {hero.portrait_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={hero.portrait_url}
                alt={hero.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-500 text-5xl font-bold">
                {hero.name.charAt(0)}
              </div>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 space-y-3">
          <div className="flex items-start gap-3 flex-wrap">
            <h1 className="text-3xl font-extrabold text-white">{hero.name}</h1>
            {hero.tier_label && (
              <span
                className={cn(
                  'px-3 py-1 rounded-lg border text-sm font-bold self-center',
                  getTierBg(hero.tier_label),
                  getTierColor(hero.tier_label)
                )}
              >
                Tier {hero.tier_label}
              </span>
            )}
          </div>

          {hero.title && (
            <p className="text-gray-400 italic">&ldquo;{hero.title}&rdquo;</p>
          )}

          {/* Roles */}
          <div className="flex flex-wrap gap-2">
            {hero.roles.map((role) => (
              <Badge key={role} label={role} className="bg-gray-700 text-gray-200 px-3 py-1 text-sm" />
            ))}
            {hero.specialty && (
              <Badge label={hero.specialty} className="bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 px-3 py-1 text-sm" />
            )}
          </div>

          {/* Rates */}
          <div className="flex flex-wrap gap-6 text-sm">
            {hero.win_rate != null && (
              <div>
                <span className="text-gray-500">Win Rate</span>{' '}
                <span className="text-green-400 font-semibold">{formatRate(hero.win_rate)}</span>
              </div>
            )}
            {hero.pick_rate != null && (
              <div>
                <span className="text-gray-500">Pick Rate</span>{' '}
                <span className="text-blue-400 font-semibold">{formatRate(hero.pick_rate)}</span>
              </div>
            )}
            {hero.ban_rate != null && (
              <div>
                <span className="text-gray-500">Ban Rate</span>{' '}
                <span className="text-red-400 font-semibold">{formatRate(hero.ban_rate)}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      {hero.stats && Object.keys(hero.stats).length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-white mb-4">Base Stats</h2>
          <div className="rounded-xl bg-gray-800 border border-gray-700/50 p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {(Object.entries(hero.stats) as [keyof HeroBaseStats, number][]).map(([key, val]) => (
              <div key={key} className="bg-gray-700/40 rounded-lg p-3">
                <p className="text-gray-500 text-xs mb-1">{STAT_LABELS[key] ?? key}</p>
                <p className="text-white font-semibold text-sm">{val}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {hero.skills && hero.skills.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-white mb-4">Skills</h2>
          <div className="space-y-3">
            {hero.skills.map((skill, i) => (
              <div key={`${skill.type}-${i}`} className="rounded-xl bg-gray-800 border border-gray-700/50 p-4 flex gap-4">
                {skill.icon_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={skill.icon_url} alt={skill.name} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-white">{skill.name}</span>
                    <Badge label={skill.type.replace('_', ' ')} className="capitalize text-xs" />
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{skill.description}</p>
                  {skill.cooldown && skill.cooldown !== 'null' && (
                    <p className="text-xs text-gray-500 mt-1">
                      Cooldown: {Array.isArray(skill.cooldown) ? skill.cooldown.join(' / ') : skill.cooldown}s
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Builds */}
      {builds.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-white mb-4">Recommended Builds</h2>
          <div className="space-y-4">
            {builds.map((build, idx) => (
              <div key={build.id ?? idx} className="rounded-xl bg-gray-800 border border-gray-700/50 p-4">
                {build.title && (
                  <h3 className="font-semibold text-gray-200 mb-3">{build.title}</h3>
                )}
                <div className="flex flex-wrap gap-2">
                  {build.items.map((item, i) => (
                    <div key={item.item_id + i} className="flex items-center gap-2 bg-gray-700/50 rounded-lg px-3 py-2">
                      {item.icon_url && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.icon_url} alt={item.name} className="w-8 h-8 rounded object-cover" />
                      )}
                      <div>
                        <p className="text-white text-xs font-medium">{item.name}</p>
                        {item.price != null && (
                          <p className="text-yellow-400 text-xs">{item.price}g</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                {build.notes && (
                  <p className="text-gray-500 text-xs mt-3 italic">{build.notes}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Counters & Synergies */}
      {(counterList.length > 0 || counteredByList.length > 0 || synergyList.length > 0) && (
        <section>
          <h2 className="text-xl font-bold text-white mb-4">Counters &amp; Synergies</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Counters */}
            {counterList.length > 0 && (
              <div className="rounded-xl bg-green-500/10 border border-green-500/30 p-4">
                <h3 className="text-green-400 font-semibold text-sm mb-3">Strong Against</h3>
                <div className="space-y-2">
                  {counterList.map((c) => (
                    <div key={c.hero_slug} className="flex items-center gap-2">
                      {c.hero_portrait && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={c.hero_portrait} alt={c.hero_name} className="w-7 h-7 rounded-full object-cover" />
                      )}
                      <span className="text-gray-200 text-sm">{c.hero_name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Countered by */}
            {counteredByList.length > 0 && (
              <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-4">
                <h3 className="text-red-400 font-semibold text-sm mb-3">Weak Against</h3>
                <div className="space-y-2">
                  {counteredByList.map((c) => (
                    <div key={c.hero_slug} className="flex items-center gap-2">
                      {c.hero_portrait && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={c.hero_portrait} alt={c.hero_name} className="w-7 h-7 rounded-full object-cover" />
                      )}
                      <span className="text-gray-200 text-sm">{c.hero_name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Synergies */}
            {synergyList.length > 0 && (
              <div className="rounded-xl bg-blue-500/10 border border-blue-500/30 p-4">
                <h3 className="text-blue-400 font-semibold text-sm mb-3">Good With</h3>
                <div className="space-y-2">
                  {synergyList.map((c) => (
                    <div key={c.hero_slug} className="flex items-center gap-2">
                      {c.hero_portrait && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={c.hero_portrait} alt={c.hero_name} className="w-7 h-7 rounded-full object-cover" />
                      )}
                      <span className="text-gray-200 text-sm">{c.hero_name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
