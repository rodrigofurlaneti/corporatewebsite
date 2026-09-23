import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Theme = 'dark' | 'light';
interface ThemeState {
  theme: Theme;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>()(persist((set) => ({
  theme: 'dark',
  toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
}), { name: 'syncbar-theme', partialize: ({ theme }) => ({ theme }) }));

export function initializeTheme() {
  const applyTheme = ({ theme }: ThemeState) => {
    document.documentElement.dataset.theme = theme === 'light' ? 'light' : 'dark';
  };
  applyTheme(useThemeStore.getState());
  useThemeStore.subscribe(applyTheme);
}
