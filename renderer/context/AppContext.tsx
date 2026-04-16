import React, { createContext, useContext, useEffect, useState } from 'react';
import { ShopInfo, Invoice, AppState } from '../types';

interface AppContextType {
  state: AppState;
  setShopInfo: (info: ShopInfo) => void;
  setAccentColor: (color: string) => void;
  setDefaultTemplate: (template: 'classic' | 'modern' | 'minimal') => void;
  addInvoice: (invoice: Invoice) => void;
  toggleTheme: () => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = 'invoice_app_data';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>({
    shopInfo: null,
    invoices: [],
    theme: 'light',
    accentColor: '250 85% 65%', // Default
    defaultTemplate: 'classic',
  });

  const [isLoaded, setIsLoaded] = useState(false);

  // Load from LocalStorage
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setState(parsed);
      } catch (e) {
        console.error('Failed to parse storage data', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      document.documentElement.setAttribute('data-theme', state.theme);
      if (state.accentColor) {
        document.documentElement.style.setProperty('--accent', state.accentColor);
      }
    }
  }, [state, isLoaded]);

  const setShopInfo = (shopInfo: ShopInfo) => {
    setState((prev) => ({ ...prev, shopInfo }));
  };

  const setAccentColor = (accentColor: string) => {
    setState((prev) => ({ ...prev, accentColor }));
  };

  const setDefaultTemplate = (defaultTemplate: 'classic' | 'modern' | 'minimal') => {
    setState((prev) => ({ ...prev, defaultTemplate }));
  };

  const addInvoice = (invoice: Invoice) => {
    setState((prev) => ({
      ...prev,
      invoices: [invoice, ...prev.invoices],
    }));
  };

  const toggleTheme = () => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      shopInfo: null,
      invoices: [],
      theme: 'light',
    });
  };

  return (
    <AppContext.Provider value={{ state, setShopInfo, setAccentColor, setDefaultTemplate, addInvoice, toggleTheme, logout }}>
      {isLoaded && children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
