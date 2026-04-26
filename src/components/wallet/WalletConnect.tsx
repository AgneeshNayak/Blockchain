// =============================================================================
// ChainProof - WalletConnect Component
// RainbowKit ConnectButton wrapper matching the app theme
// =============================================================================

'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import { walletConnectEnabled } from '@/lib/app-config';
import { Button } from '@/components/ui/button';

export function WalletConnect() {
  if (!walletConnectEnabled) {
    return (
      <Button
        type="button"
        variant="outline"
        disabled
        title="Set NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID to enable wallet connect."
      >
        Wallet Unavailable
      </Button>
    );
  }

  return (
    <ConnectButton.Custom>
      {({
        account,
        chain,
        openAccountModal,
        openChainModal,
        openConnectModal,
        authenticationStatus,
        mounted,
      }) => {
        const ready = mounted && authenticationStatus !== 'loading';
        const connected =
          ready && account && chain && (!authenticationStatus || authenticationStatus === 'authenticated');

        return (
          <div
            {...(!ready && {
              'aria-hidden': true,
              style: {
                opacity: 0,
                pointerEvents: 'none',
                userSelect: 'none',
              },
            })}
          >
            {(() => {
              if (!connected) {
                return (
                  <Button onClick={openConnectModal} type="button" variant="outline">
                    Connect Wallet
                  </Button>
                );
              }

              if (chain.unsupported) {
                return (
                  <Button onClick={openChainModal} type="button" variant="destructive">
                    Wrong network
                  </Button>
                );
              }

              return (
                <div className="flex items-center gap-3">
                  <button
                    onClick={openChainModal}
                    className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-1.5 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-700"
                    type="button"
                  >
                    {chain.hasIcon ? (
                      <div className="h-5 w-5 overflow-hidden rounded-full">
                        {chain.iconUrl ? (
                          <img
                            alt={chain.name ?? 'Chain icon'}
                            src={chain.iconUrl}
                            className="h-full w-full"
                          />
                        ) : null}
                      </div>
                    ) : null}
                    {chain.name}
                  </button>

                  <button
                    onClick={openAccountModal}
                    type="button"
                    className="flex items-center rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-1.5 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-700"
                  >
                    {account.displayName}
                    {account.displayBalance ? ` (${account.displayBalance})` : ''}
                  </button>
                </div>
              );
            })()}
          </div>
        );
      }}
    </ConnectButton.Custom>
  );
}
