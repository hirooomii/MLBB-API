'use client';

import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';

interface PlayerSearchFormProps {
  onSearch: (name: string, server: string) => void;
  isLoading?: boolean;
}

export function PlayerSearchForm({ onSearch, isLoading = false }: PlayerSearchFormProps) {
  const [name, setName] = useState('');
  const [server, setServer] = useState('');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (name.trim()) {
      onSearch(name.trim(), server.trim());
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <label htmlFor="player-name" className="block text-sm font-medium text-gray-400 mb-1">
            Player Name
          </label>
          <input
            id="player-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter player name..."
            className="w-full px-4 py-2.5 rounded-lg bg-gray-800 border border-gray-700 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-yellow-500 text-sm transition-colors"
          />
        </div>
        <div className="sm:w-40">
          <label htmlFor="server-id" className="block text-sm font-medium text-gray-400 mb-1">
            Server ID{' '}
            <span className="text-gray-600 font-normal">(optional)</span>
          </label>
          <input
            id="server-id"
            type="text"
            value={server}
            onChange={(e) => setServer(e.target.value)}
            placeholder="e.g. 5101"
            className="w-full px-4 py-2.5 rounded-lg bg-gray-800 border border-gray-700 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-yellow-500 text-sm transition-colors"
          />
        </div>
        <div className="sm:self-end">
          <button
            type="submit"
            disabled={isLoading || !name.trim()}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-yellow-500 hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed text-gray-900 font-semibold text-sm transition-colors"
          >
            {isLoading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Search size={16} />
            )}
            Search
          </button>
        </div>
      </div>
    </form>
  );
}
