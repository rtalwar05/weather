import { NextRequest, NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';

export async function POST(req: NextRequest) {
  const sql = neon(process.env.DATABASE_URL || '');
  const { name, region, country, lat, lon } = await req.json();

  await sql`CREATE TABLE IF NOT EXISTS session_history (city TEXT, country TEXT, region TEXT, lat DOUBLE, lon DOUBLE)`;
  await sql`INSERT INTO session_history (city, region, country, lat, lon)
   VALUES (${name}, ${region}, ${country}, ${lat}, ${lon})`;

  return NextResponse.json({ success: true });
}
