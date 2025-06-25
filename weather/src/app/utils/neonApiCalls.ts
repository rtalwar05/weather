export async function getSessionHistory(sessionID: string) {
  const res = await fetch(`/api/neon?sessionID=${encodeURIComponent(sessionID)}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  if (!res.ok) throw new Error('Failed to fetch session history');
  return res.json();
}
