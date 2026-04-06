import { 
  LayoutDashboardIcon, 
  ReceiptIcon, 
  PieChartIcon, 
  SettingsIcon, 
  LogOutIcon,
  WalletIcon
} from 'lucide-react';
import { cn } from '../utils/cn';
import { useFinanceStore } from '../store/useFinanceStore';

const menuItems = [
  { id: 'dashboard', icon: LayoutDashboardIcon, label: 'Dashboard' },
  { id: 'transactions', icon: ReceiptIcon, label: 'Transactions' },
  { id: 'reports', icon: PieChartIcon, label: 'Reports' },
  { id: 'settings', icon: SettingsIcon, label: 'Settings' },
];

export const Sidebar = () => {
  const { activeTab, setActiveTab } = useFinanceStore();

  return (
    <aside className="hidden lg:flex flex-col w-64 border-r bg-card h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="p-2 rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
          <WalletIcon className="w-6 h-6" />
        </div>
        <span className="font-bold text-xl tracking-tight">FINNED</span>
      </div>
      
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 w-full text-left",
              activeTab === item.id 
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/10" 
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </button>
        ))}
      </nav>
      
      <div className="p-4 border-t mt-auto">
        <button className="flex items-center gap-3 px-4 py-3 text-rose-500 font-medium hover:bg-rose-50 hover:dark:bg-rose-950/20 rounded-xl w-full transition-colors">
          <LogOutIcon className="w-5 h-5" />
          Logout
        </button>
      </div>
    </aside>
  );
};
