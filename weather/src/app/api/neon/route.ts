import { NextRequest, NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';

export async function POST(req: NextRequest) {
  const sql = neon(process.env.DATABASE_URL || '');
  const { name, region, country, lat, lon, sessionID, time } = await req.json();

  await sql`CREATE TABLE IF NOT EXISTS search_history 
  (time TIMESTAMP, session TEXT, name TEXT, country TEXT, region TEXT, lat FLOAT, lon FLOAT)`;
  await sql`INSERT INTO search_history (time, session, name, region, country, lat, lon)
   VALUES (current_timestamp,${sessionID},${name}, ${region}, ${country}, ${lat}, ${lon})`;

  return NextResponse.json({ success: true });
}

export async function GET(req: NextRequest) {
  const sql = neon(process.env.DATABASE_URL || '');
  const sessionID = req.nextUrl.searchParams.get('sessionID');

  const result = await sql`SELECT DISTINCT * FROM search_history 
  WHERE session = ${sessionID} ORDER BY time DESC LIMIT 5`;

  return NextResponse.json(result || []);
}
