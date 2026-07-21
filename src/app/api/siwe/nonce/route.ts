import { getSession } from '@/utils/siweServer';
import { generateSiweNonce } from 'viem/siwe';

export async function GET() {
  const session = await getSession();
  if (!session.nonce) {
    session.nonce = generateSiweNonce();
    await session.save();
  }
  // The connectkit-next-siwe client reads res.text() — return plain text.
  return new Response(session.nonce, {
    headers: { 'Content-Type': 'text/plain' },
  });
}
