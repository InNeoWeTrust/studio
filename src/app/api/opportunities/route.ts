
import { NextResponse } from 'next/server';
import { MOCK_SCHOLARSHIPS } from '@/lib/education-data';

export async function GET() {
  // In a real application, this is where you would fetch data from your
  // database, which has been populated by your data pipeline.
  // For now, we'll just return the mock data.
  return NextResponse.json(MOCK_SCHOLARSHIPS);
}
