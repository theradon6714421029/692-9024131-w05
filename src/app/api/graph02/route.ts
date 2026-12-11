import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
  try {
    const data = await query({
      query: 'SELECT `Distributor`, SUM(`World Wide Sales (in $)`) AS sum_total_gross FROM `highest_holywood_grossing_movies` GROUP BY `Distributor` ORDER BY sum_total_gross DESC LIMIT 10;',
    });
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching graph02' }, { status: 500 });
  }
}
