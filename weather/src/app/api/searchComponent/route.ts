import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q');
  const apiKey = process.env.WEATHER_API_KEY;

  if (!q) {
    return NextResponse.json({ error: 'Query is required' }, { status: 400 });
  }

  const url = `http://api.weatherapi.com/v1/search.json?key=${apiKey}&q=${encodeURIComponent(q)}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    return NextResponse.json(data);
  } catch (_error) {
    return NextResponse.json({ error: 'Failed to fetch city suggestions' }, { status: 500 });
  }
}
