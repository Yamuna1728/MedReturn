'use client';

import React, { useState } from 'react';
import { Search, Bell, Menu, RefreshCw, Zap } from 'lucide-react';
import { toast } from 'sonner';

interface TopbarProps {
  pageTitle?: string;
  pageSubtitle?: string;
  sidebarCollapsed?: boolean;
  onToggleSidebar?: () => void;
}

export default function Topbar({ pageTitle, pageSubtitle, onToggleSidebar }: TopbarProps) {
  const [searchVal, setSearchVal] = useState('');

  const handleDemoMode = () => {
    toast.success('Demo mode activated — synthetic data loaded for 5 organizations, 50 medicines', {
      duration: 4000,
      icon: '⚡',
    });
  };

  return (
    <header
      className="sticky top-0 z-30 bg-card border-b border-border flex items-center gap-4 px-6 lg:px-8 xl:px-10"
      style={{ height: 'var(--topbar-height)' }}
    >
      {/* Mobile menu */}
      <button
        onClick={onToggleSidebar}
        className="lg:hidden p-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
        aria-label="Toggle sidebar"
      >
        <Menu size={20} />
      </button>

      {/* Page title */}
      <div className="flex-1 min-w-0">
        {pageTitle && (
          <div>
            <h1 className="text-lg font-bold text-foreground leading-tight truncate">{pageTitle}</h1>
            {pageSubtitle && (
              <p className="text-xs text-muted-foreground truncate">{pageSubtitle}</p>
            )}
          </div>
        )}
      </div>

      {/* Search */}
      <div className="hidden md:flex items-center gap-2 bg-muted rounded-lg px-3 py-2 w-64 border border-transparent focus-within:border-primary focus-within:bg-card transition-all">
        <Search size={15} className="text-muted-foreground flex-shrink-0" />
        <input
          type="text"
          placeholder="Search medicines, batches..."
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
          className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
        />
        <kbd className="hidden lg:inline-flex text-xs text-muted-foreground bg-card border border-border rounded px-1.5 py-0.5">⌘K</kbd>
      </div>

      {/* Demo Mode */}
      <button
        onClick={handleDemoMode}
        className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-accent text-accent-foreground hover:bg-warning/10 transition-colors"
        style={{ color: 'var(--warning-foreground)' }}
      >
        <Zap size={13} />
        Demo Mode
      </button>

      {/* Refresh */}
      <button
        className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors scale-press"
        title="Refresh data"
        onClick={() => toast.info('Data refreshed', { duration: 2000 })}
      >
        <RefreshCw size={17} />
      </button>

      {/* Notifications */}
      <button className="relative p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors" title="Alerts (8 active)">
        <Bell size={17} />
        <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-danger" />
      </button>

      {/* Last updated */}
      <div className="hidden xl:flex items-center gap-1.5 text-xs text-muted-foreground">
        <span className="w-2 h-2 rounded-full bg-success pulse-live inline-block" />
        <span>Live · 15:12 UTC</span>
      </div>
    </header>
  );
}