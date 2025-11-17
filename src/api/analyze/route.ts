import { NextRequest } from 'next/server';
import { analyzeUrl } from '../../utils/summarize';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { url } = body;

    if (!url) {
      return new Response(
        JSON.stringify({ error: 'URL is required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' }} 
      );
    }

    const result = await analyzeUrl(url);

    return new Response(
      JSON.stringify(result),
      { status: 200, headers: { 'Content-Type': 'application/json' }}
    );
  } catch (error: any) {
    console.error('API Error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to analyze URL', details: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' }}
    );
  }
}

export const runtime = 'nodejs';