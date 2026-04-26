export const walletConnectProjectId =
  process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID?.trim() ?? '';

export const walletConnectEnabled =
  walletConnectProjectId.length > 0 && walletConnectProjectId !== 'demo-project-id';
