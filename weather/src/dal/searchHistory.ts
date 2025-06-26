import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL || '');

export async function createSearchHistoryTable() {
  await sql`CREATE TABLE IF NOT EXISTS search_history 
    (time TIMESTAMP, session TEXT, name TEXT, country TEXT, region TEXT, lat FLOAT, lon FLOAT)`;
}

export async function insertSearchHistory(
  sessionID: string,
  name: string,
  region: string,
  country: string,
  lat: number,
  lon: number,
) {
  await sql`INSERT INTO search_history (time, session, name, region, country, lat, lon)
    VALUES (current_timestamp, ${sessionID}, ${name}, ${region}, ${country}, ${lat}, ${lon})`;
}

export async function getLatestSearches(sessionID: string) {
  const result = await sql`WITH ranked_searches AS
    (SELECT *, ROW_NUMBER() OVER (PARTITION BY name ORDER BY TIME DESC) AS row_num
    FROM search_history
    WHERE session = ${sessionID}) 
    SELECT time, session, name, region, country, lat, lon
    FROM ranked_searches
    WHERE row_num = 1
    ORDER BY time DESC`;
  return result || [];
}
