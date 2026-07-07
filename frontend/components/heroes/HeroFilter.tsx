'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Search } from 'lucide-react';

const ROLES = ['All', 'Tank', 'Fighter', 'Assassin', 'Mage', 'Marksman', 'Support'];

interface HeroFilterProps {
  onFilter: (params: Record<string, string>) => void;
}

export function HeroFilter({ onFilter }: HeroFilterProps) {
  const [selectedRole, setSelectedRole] = useState('All');
  const [search, setSearch] = useState('');

  function handleRoleClick(role: string) {
    const newRole = role;
    setSelectedRole(newRole);
    const params: Record<string, string> = {};
    if (newRole !== 'All') params.role = newRole;
    if (search) params.name = search;
    onFilter(params);
  }

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    const newSearch = e.target.value;
    setSearch(newSearch);
    const params: Record<string, string> = {};
    if (selectedRole !== 'All') params.role = selectedRole;
    if (newSearch) params.name = newSearch;
    onFilter(params);
  }

  return (
    <div className="space-y-4 mb-6">
      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
        <input
          type="text"
          placeholder="Search heroes..."
          value={search}
          onChange={handleSearchChange}
          className="w-full pl-9 pr-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-yellow-500 text-sm transition-colors"
        />
      </div>

      {/* Role filters */}
      <div className="flex flex-wrap gap-2">
        {ROLES.map((role) => (
          <button
            key={role}
            onClick={() => handleRoleClick(role)}
            className={cn(
              'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border',
              selectedRole === role
                ? 'bg-yellow-500 text-gray-900 border-yellow-500'
                : 'bg-gray-800 text-gray-300 border-gray-700 hover:border-yellow-500/50 hover:text-yellow-400'
            )}
          >
            {role}
          </button>
        ))}
      </div>
    </div>
  );
}
