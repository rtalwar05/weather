import React from 'react';
import { historyItem } from '../../weatherData';

export default function SearchHistory({ sessionID }: { sessionID: string }) {
  const [history, setHistory] = React.useState<historyItem[]>([]);
  const [error, setError] = React.useState<string | null>(null);

  async function fetchHistory() {
    try {
      const res = await fetch(`/api/neon?sessionID=${encodeURIComponent(sessionID)}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();
      setHistory(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : '');
      setHistory([]);
    }
  }

  if (error) {
    return <div className="flex flex-col items-center justify-center mt-10 text-red-500">{error}</div>;
  }

  return (
    <div className="justify-center flex">
      <div
        className="future-weather-custom flex flex-col items-center 
        mt-2 h-[calc(100vh-100px)] max-h-[80vh] min-w-[150vh] overflow-y-auto"
      >
        <h2 className="text-2xl font-bold mb-4">Search History</h2>
        <button className="bg-teal-700 text-white px-4 py-2 rounded mb-4 hover:bg-teal-600" onClick={fetchHistory}>
          Load Search History
        </button>
        {history.length > 0 ? (
          <ul className="w-full overflow-y-auto max-h-full px-5">
            {history.map((item, index) => (
              <li key={index} className="border-b py-2">
                <div className="flex justify-between">
                  <span className="mx-1 items-center justify-between">
                    {item.name}, {item.region}, {item.country}
                  </span>
                  <span className="text-xs text-gray-500"> {new Date(item.time).toLocaleString()} </span>
                </div>
              </li>
            ))}
          </ul>
        ) : history.length === 0 ? (
          <p className="text-gray-500">No search history available.</p>
        ) : null}
      </div>
    </div>
  );
}
