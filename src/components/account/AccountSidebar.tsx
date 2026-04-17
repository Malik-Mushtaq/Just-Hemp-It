import { CreditCard, KeyRound, LayoutGrid, LogOut, Package, UserCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const items = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutGrid },
  { to: "/profile", label: "My Profile", icon: UserCircle2 },
  { to: "/order-history", label: "Order History", icon: Package },
  { to: "/payment-methods", label: "Payment Methods", icon: CreditCard },
  { to: "/change-password", label: "Change Password", icon: KeyRound },
];

interface AccountSidebarProps {
  activePath: string;
  userName: string;
  onLogout: () => void;
}

const AccountSidebar = ({ activePath, userName, onLogout }: AccountSidebarProps) => (
  <aside className="w-full lg:w-72">
    <div className="brand-panel p-6">
      <div className="brand-hero p-5">
        <div className="relative z-10 flex items-center gap-4">
          <div className="h-14 w-14 rounded-full border border-white/20 bg-white/10 flex items-center justify-center shadow-inner">
            <UserCircle2 className="h-8 w-8 text-surface-dark-foreground" />
          </div>
          <div>
            <p className="brand-chip">Account</p>
            <p className="mt-3 text-lg font-semibold text-surface-dark-foreground">{userName}</p>
            <p className="text-sm text-surface-dark-foreground/70">Manage your JUST HEMP IT profile</p>
          </div>
        </div>
      </div>

      <nav className="mt-5 space-y-2 text-sm">
        {items.map(({ to, label, icon: Icon }) => {
          const active = activePath === to;
          return (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 transition-all ${
                active
                  ? "bg-primary text-primary-foreground shadow-[0_14px_30px_rgba(63,79,35,0.18)]"
                  : "text-foreground/80 hover:bg-[hsl(var(--muted)/0.7)]"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="font-medium">{label}</span>
            </Link>
          );
        })}

        <button
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-red-600 transition-all hover:bg-red-50"
        >
          <LogOut className="h-4 w-4" />
          <span className="font-medium">Logout</span>
        </button>
      </nav>
    </div>
  </aside>
);

export default AccountSidebar;
