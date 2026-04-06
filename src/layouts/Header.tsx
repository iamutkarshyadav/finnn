import { 
  SunIcon, 
  MoonIcon, 
  ShieldCheckIcon,
  ShieldIcon,
  BellIcon,
  MenuIcon
} from 'lucide-react';
import { useFinanceStore } from '../store/useFinanceStore';
import { Button } from '../components/ui/Button';
import { cn } from '../utils/cn';

export const Header = () => {
  const { role, setRole, theme, toggleTheme, activeTab } = useFinanceStore();

  const getTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Financial Overview';
      case 'transactions': return 'Manage Transactions';
      case 'reports': return 'Reports & Analytics';
      case 'settings': return 'Dashboard Settings';
      default: return 'Finance Dashboard';
    }
  };

  return (
    <header className="h-16 border-b bg-background/80 backdrop-blur-md sticky top-0 z-40 px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="lg:hidden">
          <MenuIcon className="w-5 h-5" />
        </Button>
        <div className="hidden sm:block">
          <h1 className="text-xl font-bold tracking-tight">{getTitle()}</h1>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        {/* Role Switcher */}
        <div className="hidden md:flex items-center bg-muted/50 rounded-full p-1 border">
          <button
            onClick={() => setRole('viewer')}
            className={cn(
              "flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200",
              role === 'viewer' 
                ? "bg-background shadow-sm text-foreground" 
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <ShieldIcon className="w-3.5 h-3.5" />
            Viewer
          </button>
          <button
            onClick={() => setRole('admin')}
            className={cn(
              "flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200",
              role === 'admin' 
                ? "bg-background shadow-sm text-foreground" 
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <ShieldCheckIcon className="w-3.5 h-3.5" />
            Admin
          </button>
        </div>

        {/* Theme Toggle */}
        <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-full">
          {theme === 'light' ? (
            <MoonIcon className="w-5 h-5" />
          ) : (
            <SunIcon className="w-5 h-5" />
          )}
        </Button>

        {/* Notification indicator */}
        <div className="relative">
          <Button variant="ghost" size="icon" className="rounded-full">
            <BellIcon className="w-5 h-5" />
          </Button>
          <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-background"></span>
        </div>

        <div className="h-8 w-px bg-border mx-1"></div>

        {/* User Profile */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-indigo-500 flex items-center justify-center text-white text-xs font-bold ring-2 ring-background">
            JD
          </div>
          <div className="hidden lg:block">
            <p className="text-xs font-bold leading-none">John Doe</p>
            <p className="text-[10px] text-muted-foreground">Premium Plan</p>
          </div>
        </div>
      </div>
    </header>
  );
};
