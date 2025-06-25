import { NextRequest, NextResponse } from 'next/server';
import { createSearchHistoryTable, insertSearchHistory, getLatestSearches } from '@/dal/searchHistory';

export async function POST(req: NextRequest) {
  try {
    const { name, region, country, lat, lon, sessionID } = await req.json();

    await createSearchHistoryTable();

    await insertSearchHistory(sessionID, name, region, country, lat, lon);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'An error occurred' },
      { status: 500 },
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const sessionID = req.nextUrl.searchParams.get('sessionID');

    if (!sessionID) {
      return NextResponse.json({ error: 'sessionID is required' }, { status: 400 });
    }

    const result = await getLatestSearches(sessionID);

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'An error occurred' },
      { status: 500 },
    );
  }
}
