import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
  try {
    const data = await query({
      query: 'SELECT `Year` AS release_year, SUM(`World Wide Sales (in $)`) AS sum_total_gross FROM `highest_holywood_grossing_movies` GROUP BY `Year` ORDER BY `Year`;',
    });
    return NextResponse.json(data);
} catch (error: any) {
  console.error('SQL Error:', error);
  return NextResponse.json(
    { message: 'Error fetching graph01', detail: error?.message || String(error) },
    { status: 500 }
  );
}
}
