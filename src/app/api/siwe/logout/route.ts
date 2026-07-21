import { getSession } from '@/utils/siweServer';
import { NextResponse } from 'next/server';

export async function GET() {
  const session = await getSession();
  session.destroy();
  return new NextResponse(null, { status: 200 });
}
