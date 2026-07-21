import { getSession } from '@/utils/siweServer';
import { NextResponse, type NextRequest } from 'next/server';
import { createPublicClient, http } from 'viem';
import * as allChains from 'viem/chains';
import { parseSiweMessage } from 'viem/siwe';

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    const { message, signature } = await req.json();
    const parsed = parseSiweMessage(message);

    if (parsed.nonce !== session.nonce) {
      return new NextResponse('Invalid nonce.', { status: 422 });
    }

    const chain = Object.values(allChains).find(
      (c: any) => c.id === parsed.chainId
    );
    if (!chain) {
      throw new Error('Chain not found.');
    }

    const publicClient = createPublicClient({ chain, transport: http() });
    const verified = await publicClient.verifySiweMessage({
      message,
      signature,
      nonce: session.nonce,
    });
    if (!verified) {
      return new NextResponse('Unable to verify signature.', { status: 422 });
    }

    session.address = parsed.address;
    session.chainId = parsed.chainId;
    await session.save();
    return new NextResponse(null, { status: 200 });
  } catch (error) {
    return new NextResponse(String(error), { status: 400 });
  }
}
