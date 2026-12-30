import { useEffect, useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { Bell, LogOut, Menu } from 'lucide-react';
import Sidebar from '../components/common/Sidebar';
import { useAuth } from '../context/AuthContext';
import { fetchAdminNotifications } from '../services/adminService';

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchAdminNotifications(true)
      .then((res) => setUnreadCount(res.unreadCount || 0))
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <div className="flex min-h-screen bg-canvas text-ink">
      <Sidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-surface px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin sidebar"
              className="rounded-md p-2 text-ink-secondary hover:bg-surface-light hover:text-navy lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-xs font-semibold uppercase tracking-wider text-navy/75">
              Operations Console
            </span>
          </div>

          <div className="flex items-center gap-3">
            {user && (
              <span className="hidden text-xs font-medium text-ink-secondary md:inline">
                {user.name}
              </span>
            )}

            <Link
              to="/admin/notifications"
              aria-label="Admin notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-ink-secondary transition-colors hover:border-brand/40 hover:bg-surface-light hover:text-navy"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-highlight px-1 text-[10px] font-semibold text-white tabular-nums">
                  {unreadCount}
                </span>
              )}
            </Link>

            <Link
              to="/admin/products/new"
              className="hidden rounded-md bg-brand px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-brand-hover sm:inline-block"
            >
              + New Product
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              aria-label="Sign out"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-ink-secondary transition-colors hover:border-brand/40 hover:bg-surface-light hover:text-navy"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
