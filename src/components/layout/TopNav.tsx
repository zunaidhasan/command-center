import React, { useState } from 'react';
import { Sun, Moon, Maximize, Minimize, Menu } from 'lucide-react';
import { GreetingSection } from '@/components/layout/GreetingSection';
import { UniversalSearch } from '@/components/search/UniversalSearch';
import { ProfileDropdown } from '@/components/profile/ProfileDropdown';
import { NotificationsDrawer } from '@/components/layout/NotificationsDrawer';
import { QuickAddMenu } from '@/components/layout/QuickAddMenu';
import { BookmarkModal } from '@/components/bookmarks/BookmarkModal';
import { WorkspaceManagerModal } from '@/components/dashboard/WorkspaceManagerModal';
import { WidgetLibraryModal } from '@/components/dashboard/WidgetLibraryModal';
import { useThemeStore } from '@/store/useThemeStore';
import { useUIStore } from '@/store/useUIStore';
import { useProductivityStore } from '@/store/useProductivityStore';

export const TopNav: React.FC = () => {
  const { theme, setPreset } = useThemeStore();
  const { setActiveView, toggleMobileNav } = useUIStore();
  const { addTask } = useProductivityStore();

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [bookmarkModalOpen, setBookmarkModalOpen] = useState(false);
  const [workspaceModalOpen, setWorkspaceModalOpen] = useState(false);
  const [widgetLibraryOpen, setWidgetLibraryOpen] = useState(false);

  const toggleThemeMode = () => {
    if (theme.preset === 'light') {
      setPreset('midnight');
    } else {
      setPreset('light');
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  const handleQuickAddTask = async () => {
    const title = window.prompt('Enter new task:');
    if (title?.trim()) {
      await addTask({
        title: title.trim(),
        priority: 'medium',
        completed: false,
      });
    }
  };

  return (
    <>
      <header className="w-full sticky top-0 z-20 bg-background/80 backdrop-blur-md border-b border-border/40 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2 px-3 sm:px-4 md:px-6 flex flex-col gap-3 select-none">
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <button
              onClick={toggleMobileNav}
              className="md:hidden shrink-0 p-2 -ml-1 rounded-sm-card text-text-muted hover:text-text-primary hover:bg-surface-secondary transition-colors"
              title="Open menu"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="min-w-0 flex-1">
              <GreetingSection />
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <QuickAddMenu
              onAddBookmark={() => setBookmarkModalOpen(true)}
              onAddTask={handleQuickAddTask}
              onAddNote={() => setActiveView('productivity')}
              onAddProject={() => setActiveView('projects')}
              onAddWorkspace={() => setWorkspaceModalOpen(true)}
              onAddWidget={() => setWidgetLibraryOpen(true)}
            />

            <button
              onClick={toggleThemeMode}
              title={`Switch to ${theme.preset === 'light' ? 'Dark' : 'Light'} Mode`}
              className="p-2 rounded-sm-card text-text-muted hover:text-text-primary hover:bg-surface-secondary transition-colors"
            >
              {theme.preset === 'light' ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5 text-amber-400/90" />
              )}
            </button>

            <NotificationsDrawer />

            <button
              onClick={toggleFullscreen}
              title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
              className="p-2 rounded-sm-card text-text-muted hover:text-text-primary hover:bg-surface-secondary transition-colors hidden sm:inline-flex"
            >
              {isFullscreen ? (
                <Minimize className="w-5 h-5" />
              ) : (
                <Maximize className="w-5 h-5" />
              )}
            </button>

            <ProfileDropdown />
          </div>
        </div>

        <div className="w-full max-w-xl md:mx-auto">
          <UniversalSearch />
        </div>
      </header>

      {bookmarkModalOpen && (
        <BookmarkModal
          isOpen={bookmarkModalOpen}
          onClose={() => setBookmarkModalOpen(false)}
          defaultFolderId="folder-1"
        />
      )}

      {workspaceModalOpen && (
        <WorkspaceManagerModal
          isOpen={workspaceModalOpen}
          onClose={() => setWorkspaceModalOpen(false)}
        />
      )}

      {widgetLibraryOpen && (
        <WidgetLibraryModal
          isOpen={widgetLibraryOpen}
          onClose={() => setWidgetLibraryOpen(false)}
        />
      )}
    </>
  );
};
