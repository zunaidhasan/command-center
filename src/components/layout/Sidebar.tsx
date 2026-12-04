import React, { useEffect } from 'react';
import {
  Home,
  Bookmark,
  FolderGit2,
  Wrench,
  CheckSquare,
  BarChart2,
  Settings,
  ChevronLeft,
  ChevronRight,
  Lock,
  X,
} from 'lucide-react';
import { useUIStore, ActiveView } from '@/store/useUIStore';
import { useLockStore } from '@/store/useLockStore';
import { cn } from '@/utils/cn';

interface NavItem {
  id: ActiveView;
  label: string;
  icon: React.ElementType;
  badge?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'tools', label: 'Tools', icon: Wrench },
  { id: 'productivity', label: 'Productivity', icon: CheckSquare },
  { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC = () => {
  const {
    activeView,
    setActiveView,
    sidebarCollapsed,
    toggleSidebar,
    isOnline,
    mobileNavOpen,
    setMobileNavOpen,
  } = useUIStore();
  const lockEnabled = useLockStore((state) => state.config.enabled);
  const lockNow = useLockStore((state) => state.lockNow);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileNavOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [setMobileNavOpen]);

  useEffect(() => {
    if (mobileNavOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileNavOpen]);

  const handleNavClick = (id: ActiveView) => {
    setActiveView(id);
    setMobileNavOpen(false);
  };

  const showLabels = !sidebarCollapsed || mobileNavOpen;

  return (
    <>
      <div
        className={cn(
          'fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden',
          mobileNavOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
        onClick={() => setMobileNavOpen(false)}
        aria-hidden={!mobileNavOpen}
      />

      <aside
        className={cn(
          'flex flex-col justify-between border-r border-border bg-surface/95 backdrop-blur-md transition-all duration-300 z-50 select-none',
          'fixed inset-y-0 left-0 h-[100dvh] w-[min(18rem,85vw)]',
          mobileNavOpen ? 'translate-x-0 shadow-elevated' : '-translate-x-full',
          'md:relative md:translate-x-0 md:h-auto md:min-h-screen md:shadow-none md:z-30',
          sidebarCollapsed ? 'md:w-20' : 'md:w-64'
        )}
      >
        <div className="p-4 border-b border-border/60">
          <div className="flex items-center justify-between">
            <div
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 cursor-pointer group min-w-0"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-[#99001A] flex items-center justify-center font-heading font-black text-white text-lg tracking-tight shadow-md shadow-primary/25 group-hover:scale-105 transition-transform shrink-0">
                ZH
              </div>
              {showLabels && (
                <div className="overflow-hidden transition-all duration-200 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-heading font-bold text-lg text-text-primary tracking-tight">
                      Labs
                    </span>
                    <span className="text-[10px] font-mono uppercase bg-primary/20 text-primary-light px-1.5 py-0.5 rounded shrink-0">
                      OS
                    </span>
                  </div>
                  <p className="text-[11px] text-text-muted font-mono tracking-wider truncate">
                    Build • Automate • Grow
                  </p>
                </div>
              )}
            </div>

            {!sidebarCollapsed && (
              <button
                onClick={toggleSidebar}
                title="Collapse sidebar"
                className="hidden md:inline-flex p-1.5 rounded-sm-card text-text-muted hover:text-text-primary hover:bg-surface-secondary transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={() => setMobileNavOpen(false)}
              title="Close menu"
              className="md:hidden p-1.5 rounded-sm-card text-text-muted hover:text-text-primary hover:bg-surface-secondary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1.5 overflow-y-auto overscroll-contain">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-sm-card text-sm font-medium transition-all group relative',
                  isActive
                    ? 'bg-gradient-to-r from-primary/20 to-primary/5 text-white border-l-2 border-primary shadow-sm shadow-primary/10 font-semibold'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-secondary/70'
                )}
              >
                <Icon
                  className={cn(
                    'w-5 h-5 shrink-0 transition-colors',
                    isActive ? 'text-primary' : 'text-text-muted group-hover:text-text-primary'
                  )}
                />
                {showLabels && <span className="truncate">{item.label}</span>}
                {!showLabels && (
                  <div className="absolute left-full ml-2 px-2.5 py-1 bg-surface-secondary border border-border text-xs rounded-sm-card text-text-primary whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity shadow-elevated z-50">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-border/60 space-y-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          {sidebarCollapsed && !mobileNavOpen ? (
            <div className="flex flex-col items-center gap-2">
              {lockEnabled && (
                <button
                  onClick={() => void lockNow('manual')}
                  title="Lock browser"
                  aria-label="Lock browser"
                  className="p-2 rounded-sm-card text-primary/80 hover:text-primary hover:bg-primary/10 transition-colors"
                >
                  <Lock className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={toggleSidebar}
                title="Expand sidebar"
                className="hidden md:inline-flex p-2 rounded-sm-card text-text-muted hover:text-text-primary hover:bg-surface-secondary transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <div
                className={cn(
                  'w-2.5 h-2.5 rounded-full',
                  isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
                )}
                title={isOnline ? 'Online' : 'Offline'}
              />
            </div>
          ) : (
            <>
              {lockEnabled && (
                <button
                  onClick={() => void lockNow('manual')}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-sm-card border border-border bg-surface-secondary/60 text-xs font-medium text-text-secondary hover:text-text-primary hover:border-primary/40 transition-colors group"
                >
                  <span className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                    Lock Browser
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                    Secure
                  </span>
                </button>
              )}
              <div className="bg-surface-secondary/50 rounded-sm-card p-2.5 border border-border/60">
                <div className="flex items-center justify-between text-xs text-text-muted font-mono mb-1.5">
                  <span>v1.0.0</span>
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
                    Online
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-text-muted">
                  <span>Extension Mode</span>
                  <span className="text-primary font-mono font-medium">MV3 Active</span>
                </div>
              </div>
            </>
          )}
        </div>
      </aside>
    </>
  );
};
