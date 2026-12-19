import React, { createContext, useContext, useEffect, useState } from 'react';
import { isCountrySlug, type CountrySlug } from '../data/countries';

interface AppContextValue {
  darkMode: boolean;
  toggleDarkMode: () => void;
  bookmarks: string[];
  toggleBookmark: (slug: string) => void;
  isBookmarked: (slug: string) => boolean;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  preferredCountry: CountrySlug | null;
  rememberCountry: boolean;
  setCountryPreference: (slug: CountrySlug | null, remember?: boolean) => void;
  setRememberCountry: (remember: boolean) => void;
  clearCountryPreference: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const THEME_KEY = 'rajdevbox_theme';
const BOOKMARKS_KEY = 'rajdevbox_bookmarks';
const COUNTRY_KEY = 'rajdevbox_country';
const REMEMBER_COUNTRY_KEY = 'rajdevbox_remember_country';

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [rememberCountry, setRememberCountryState] = useState<boolean>(() => {
    try {
      return localStorage.getItem(REMEMBER_COUNTRY_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [preferredCountry, setPreferredCountry] = useState<CountrySlug | null>(() => {
    try {
      const remember = localStorage.getItem(REMEMBER_COUNTRY_KEY) === 'true';
      if (!remember) return null;
      const saved = localStorage.getItem(COUNTRY_KEY);
      return saved && isCountrySlug(saved) ? saved : null;
    } catch {
      return null;
    }
  });

  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage quota errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(REMEMBER_COUNTRY_KEY, rememberCountry ? 'true' : 'false');
      if (rememberCountry && preferredCountry) {
        localStorage.setItem(COUNTRY_KEY, preferredCountry);
      } else if (!rememberCountry) {
        localStorage.removeItem(COUNTRY_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [rememberCountry, preferredCountry]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const toggleBookmark = (slug: string) => {
    setBookmarks((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const isBookmarked = (slug: string) => bookmarks.includes(slug);

  const setCountryPreference = (slug: CountrySlug | null, remember?: boolean) => {
    setPreferredCountry(slug);
    const shouldRemember = remember !== undefined ? remember : rememberCountry;
    if (remember !== undefined) {
      setRememberCountryState(remember);
    }
    try {
      if (shouldRemember && slug) {
        localStorage.setItem(REMEMBER_COUNTRY_KEY, 'true');
        localStorage.setItem(COUNTRY_KEY, slug);
      } else if (!slug) {
        localStorage.removeItem(COUNTRY_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  };

  const setRememberCountry = (remember: boolean) => {
    setRememberCountryState(remember);
  };

  const clearCountryPreference = () => {
    setPreferredCountry(null);
    try {
      localStorage.removeItem(COUNTRY_KEY);
    } catch {
      // Ignore storage quota errors
    }
  };

  return (
    <AppContext.Provider
      value={{
        darkMode,
        toggleDarkMode,
        bookmarks,
        toggleBookmark,
        isBookmarked,
        searchOpen,
        setSearchOpen,
        preferredCountry,
        rememberCountry,
        setCountryPreference,
        setRememberCountry,
        clearCountryPreference,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
