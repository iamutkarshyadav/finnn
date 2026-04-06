import { useFinanceStore } from '../store/useFinanceStore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { 
  ShieldCheckIcon, 
  ShieldIcon, 
  SunIcon, 
  MoonIcon, 
  DownloadIcon, 
  RotateCcwIcon
} from 'lucide-react';
import { cn } from '../utils/cn';

export const SettingsPage = () => {
  const { role, setRole, theme, toggleTheme, transactions } = useFinanceStore();

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(transactions, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "finance_data.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
        <p className="text-muted-foreground mt-1">
          Manage your preferences and data.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Role Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheckIcon className="w-5 h-5 text-primary" />
              Role Management
            </CardTitle>
            <CardDescription>
              Toggle between Admin and Viewer roles.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 bg-muted/30 p-4 rounded-xl border">
              <button
                onClick={() => setRole('viewer')}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200",
                  role === 'viewer' 
                    ? "bg-background shadow-sm text-foreground ring-1 ring-border" 
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <ShieldIcon className="w-4 h-4" />
                Viewer
              </button>
              <button
                onClick={() => setRole('admin')}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200",
                  role === 'admin' 
                    ? "bg-background shadow-sm text-foreground ring-1 ring-border" 
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <ShieldCheckIcon className="w-4 h-4" />
                Admin
              </button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground italic">
              * Admin has full CRUD access, Viewer is read-only.
            </p>
          </CardContent>
        </Card>

        {/* Theme Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SunIcon className="w-5 h-5 text-primary" />
              Appearance
            </CardTitle>
            <CardDescription>
              Choose your preferred dashboard theme.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <Button 
                variant="outline" 
                className={cn("flex-1 h-20 flex-col gap-2", theme === 'light' && "ring-2 ring-primary")}
                onClick={() => theme !== 'light' && toggleTheme()}
              >
                <SunIcon className="w-6 h-6" />
                Light Mode
              </Button>
              <Button 
                variant="outline" 
                className={cn("flex-1 h-20 flex-col gap-2", theme === 'dark' && "ring-2 ring-primary bg-muted")}
                onClick={() => theme !== 'dark' && toggleTheme()}
              >
                <MoonIcon className="w-6 h-6" />
                Dark Mode
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Data Tools */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DownloadIcon className="w-5 h-5 text-primary" />
              Data Management
            </CardTitle>
            <CardDescription>
              Export your data or reset your dashboard to initial state.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row gap-4">
            <Button variant="outline" className="flex-1 gap-2 py-6" onClick={handleExport}>
              <DownloadIcon className="w-5 h-5" />
              Export Data (JSON)
            </Button>
            <Button variant="ghost" className="flex-1 gap-2 py-6 text-rose-500 hover:bg-rose-50 hover:dark:bg-rose-950/20" onClick={handleReset}>
              <RotateCcwIcon className="w-5 h-5" />
              Reset All Data
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
