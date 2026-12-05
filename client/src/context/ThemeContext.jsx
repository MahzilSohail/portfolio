'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext({
  theme: 'dark',
  toggleTheme: () => {}
});

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const saved = localStorage.getItem('portfolio_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
    if (saved !== 'dark') {
      queueMicrotask(() => setTheme(saved));
    }
  }, []);

  const toggleTheme = (next) => {
    const target = next || (theme === 'dark' ? 'light' : 'dark');
    setTheme(target);
    document.documentElement.setAttribute('data-theme', target);
    localStorage.setItem('portfolio_theme', target);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
