'use client';

import { useState } from 'react';

interface InspectorInputProps {
  onFetchVideo: (url: string) => void;
  isLoading: boolean;
}

export default function InspectorInput({ onFetchVideo, isLoading }: InspectorInputProps) {
  const [inputUrl, setInputUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;
    onFetchVideo(inputUrl);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full my-6">
      <input
        type="text"
        value={inputUrl}
        onChange={(e) => setInputUrl(e.target.value)}
        placeholder="Paste YouTube Video URL (e.g., https://youtube.com/watch?v=...)"
        className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
      />
      <button
        type="submit"
        disabled={isLoading}
        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 font-semibold rounded-lg text-white transition-all disabled:opacity-50"
      >
        {isLoading ? 'Fetching...' : 'Inspect Video'}
      </button>
    </form>
  );
}