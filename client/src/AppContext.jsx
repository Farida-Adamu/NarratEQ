import { createContext, useContext, useState } from 'react';

export const DEFAULT_QUERY = 'Are girls in northern Nigeria less likely to finish school?';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [lastQuery, setLastQuery] = useState('');
  return (
    <AppContext.Provider value={{ lastQuery, setLastQuery }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
