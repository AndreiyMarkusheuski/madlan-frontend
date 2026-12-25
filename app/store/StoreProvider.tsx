'use client';

import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

import { Provider } from 'react-redux';

import {
  setupListeners,
} from '@reduxjs/toolkit/query';

import { makeStore } from './store';

interface StoreProviderProps {
  children: ReactNode;
}

export function StoreProvider({
  children,
}: StoreProviderProps) {
  const [store] = useState(makeStore);

  useEffect(() => {
    return setupListeners(store.dispatch);
  }, [store]);

  return (
    <Provider store={store}>
      {children}
    </Provider>
  );
}