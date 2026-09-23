import { useThemeStore } from '../stores/themeStore';
import { Button } from '../ui/animate-ui/Button';

export function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  return (
    <Button onClick={toggleTheme} aria-pressed={theme === 'light'} data-testid="theme-toggle">
      <span className="action-icon" aria-hidden="true">◐</span>
      Tema claro
    </Button>
  );
}
