'use client';

import type { Account } from '@unifi/types';
import { createContext, useContext, useState } from 'react';

interface AccountDetailState {
  account: Account | null;
  openAccount: (account: Account) => void;
  close: () => void;
}

const AccountDetailContext = createContext<AccountDetailState | undefined>(undefined);

export function AccountDetailProvider({ children }: { children: React.ReactNode }) {
  const [account, setAccount] = useState<Account | null>(null);

  return (
    <AccountDetailContext.Provider
      value={{
        account,
        openAccount: setAccount,
        close: () => setAccount(null),
      }}
    >
      {children}
    </AccountDetailContext.Provider>
  );
}

export const useAccountDetail = () => {
  const ctx = useContext(AccountDetailContext);
  if (!ctx) {
    throw new Error('useAccountDetail must be used within AccountDetailProvider');
  }
  return ctx;
};
