import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
  try {
    const data = await query({
      query: 'SELECT `Title`, `Domestic Sales (in $)`, `World Wide Sales (in $)` FROM `highest_holywood_grossing_movies` ORDER BY `World Wide Sales (in $)` DESC LIMIT 10;',
    });
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching graph03' }, { status: 500 });
  }
}