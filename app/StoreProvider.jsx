"use client";

import { useEffect, useRef } from "react";
import { Provider } from "react-redux";
import { makeStore, loadPersistedState, savePersistedState } from "@/lib/store";
import { hydrateFavorites } from "@/lib/features/favoritesSlice";
import { setTheme } from "@/lib/features/themeSlice";
import ThemeApplier from "@/components/ThemeApplier";

export default function StoreProvider({ children }) {
  const storeRef = useRef(null);
  if (!storeRef.current) {
    storeRef.current = makeStore(); // created once per browser session
  }

  useEffect(() => {
    const store = storeRef.current;

    // 1) Restore saved state AFTER mount (avoids SSR hydration mismatch)
    const saved = loadPersistedState();
    if (saved) {
      store.dispatch(hydrateFavorites(saved.favorites));
      store.dispatch(setTheme(saved.theme));
    }

    // 2) Save to localStorage whenever the store changes
    const unsubscribe = store.subscribe(() => savePersistedState(store.getState()));
    return unsubscribe;
  }, []);

  return (
    <Provider store={storeRef.current}>
      <ThemeApplier />
      {children}
    </Provider>
  );
}
