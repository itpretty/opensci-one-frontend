import { getIronSession, type SessionOptions } from 'iron-session';
import { cookies } from 'next/headers';

export type SessionData = {
  nonce?: string;
  address?: string;
  chainId?: number;
};

export const sessionOptions: SessionOptions = {
  cookieName: 'connectkit-next-siwe',
  password: process.env.SESSION_SECRET as string,
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
  },
};

export async function getSession() {
  // Next 15: cookies() is async.
  const cookieStore = await cookies();
  return getIronSession<SessionData>(cookieStore, sessionOptions);
}
