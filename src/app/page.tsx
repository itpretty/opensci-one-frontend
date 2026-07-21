'use client';

import { ConnectKitButton } from 'connectkit';
import { useAccount, useBalance } from 'wagmi';

export default function Home() {
  const { address, isConnected, chainId } = useAccount();
  const { data: balance } = useBalance({ address, chainId });

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-12 py-2">
      {isConnected && address && (
        <div className="text-center">
          <p className="text-4xl font-bold">Welcome</p>
          <p className="mt-4 font-mono text-xs opacity-70">{address}</p>
          <p className="mt-4 text-lg font-semibold">
            {balance
              ? `${Number(balance.formatted).toLocaleString(undefined, {
                  maximumFractionDigits: 4,
                })} ${balance.symbol}`
              : '—'}
          </p>
        </div>
      )}
      <ConnectKitButton />
    </div>
  );
}
