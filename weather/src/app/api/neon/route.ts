import { NextRequest, NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';

export async function POST(req: NextRequest) {
  const sql = neon(process.env.DATABASE_URL || '');
  const { name, region, country, lat, lon, sessionID } = await req.json();

  await sql`CREATE TABLE IF NOT EXISTS search_history 
  (session TEXT,city TEXT, country TEXT, region TEXT, lat FLOAT, lon FLOAT)`;
  await sql`INSERT INTO search_history (session, city, region, country, lat, lon)
   VALUES (${sessionID},${name}, ${region}, ${country}, ${lat}, ${lon})`;

  return NextResponse.json({ success: true });
}
