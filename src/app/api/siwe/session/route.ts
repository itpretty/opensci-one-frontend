import { getSession } from '@/utils/siweServer';
import { NextResponse } from 'next/server';

export async function GET() {
  const session = await getSession();
  const { address, chainId } = session;
  // The connectkit-next-siwe client reads res.json() and destructures
  // { address, chainId }; unset -> {} -> treated as signed-out.
  return NextResponse.json({ address, chainId });
}
