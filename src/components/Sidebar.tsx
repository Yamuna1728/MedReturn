'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Package, Thermometer, ShieldCheck, ArrowLeftRight, Brain, BarChart3, Bell, Settings, ChevronLeft, ChevronRight, Truck, LogOut, Building2,  } from 'lucide-react';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';


interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: number;
  group: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'nav-dashboard', label: 'Dashboard', href: '/', icon: LayoutDashboard, group: 'main' },
  { id: 'nav-inventory', label: 'Inventory', href: '/inventory-management', icon: Package, badge: 3, group: 'main' },
  { id: 'nav-coldchain', label: 'Cold Chain', href: '/cold-chain-monitor', icon: Thermometer, badge: 2, group: 'main' },
  { id: 'nav-compliance', label: 'Compliance', href: '/compliance', icon: ShieldCheck, group: 'operations' },
  { id: 'nav-redistribution', label: 'Redistribution', href: '/redistribution', icon: ArrowLeftRight, group: 'operations' },
  { id: 'nav-transfers', label: 'Transfers', href: '/transfers', icon: Truck, badge: 5, group: 'operations' },
  { id: 'nav-ai', label: 'AI Insights', href: '/ai-insights', icon: Brain, group: 'intelligence' },
  { id: 'nav-alerts', label: 'Alerts', href: '/alerts', icon: Bell, badge: 8, group: 'intelligence' },
  { id: 'nav-reports', label: 'Reports', href: '/reports', icon: BarChart3, group: 'intelligence' },
  { id: 'nav-admin', label: 'Admin', href: '/admin', icon: Building2, group: 'system' },
  { id: 'nav-settings', label: 'Settings', href: '/settings', icon: Settings, group: 'system' },
];

const GROUP_LABELS: Record<string, string> = {
  main: 'Overview',
  operations: 'Operations',
  intelligence: 'Intelligence',
  system: 'System',
};

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();

  const groups = ['main', 'operations', 'intelligence', 'system'];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <aside
      className="fixed left-0 top-0 h-full z-40 flex flex-col bg-card border-r border-border sidebar-transition overflow-hidden"
      style={{ width: collapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)' }}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-3 border-b border-border flex-shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <AppLogo size={32} />
          {!collapsed && (
            <div className="min-w-0 fade-in">
              <span className="font-bold text-base text-foreground tracking-tight block leading-tight">MedReturn</span>
              <span className="text-xs text-muted-foreground font-medium">Supply Intelligence</span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin py-3">
        {groups.map((group) => {
          const items = NAV_ITEMS.filter((n) => n.group === group);
          return (
            <div key={`group-${group}`} className="mb-1">
              {!collapsed && (
                <p className="px-4 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-widest">
                  {GROUP_LABELS[group]}
                </p>
              )}
              {items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`relative flex items-center gap-3 mx-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group ${
                      active
                        ? 'bg-primary/10 text-primary' :'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                    title={collapsed ? item.label : undefined}
                  >
                    <Icon size={18} className="flex-shrink-0" />
                    {!collapsed && (
                      <span className="flex-1 truncate fade-in">{item.label}</span>
                    )}
                    {!collapsed && item.badge && item.badge > 0 && (
                      <span className="flex-shrink-0 inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-bold bg-danger text-white fade-in">
                        {item.badge}
                      </span>
                    )}
                    {collapsed && item.badge && item.badge > 0 && (
                      <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger" />
                    )}
                    {/* Tooltip for collapsed */}
                    {collapsed && (
                      <span className="absolute left-full ml-3 px-2.5 py-1.5 rounded-lg bg-foreground text-primary-foreground text-xs font-medium whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-150 z-50 shadow-modal">
                        {item.label}
                        {item.badge ? ` (${item.badge})` : ''}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className={`border-t border-border p-3 flex-shrink-0 ${collapsed ? 'flex justify-center' : ''}`}>
        {!collapsed ? (
          <div className="flex items-center gap-3 px-1 fade-in">
            <div className="w-8 h-8 rounded-full gradient-teal flex items-center justify-center flex-shrink-0">
              <span className="text-xs font-bold text-white">RK</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">Rajesh Kumar</p>
              <p className="text-xs text-muted-foreground truncate">Hospital Manager</p>
            </div>
            <button className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors" title="Sign out">
              <LogOut size={14} />
            </button>
          </div>
        ) : (
          <div className="w-8 h-8 rounded-full gradient-teal flex items-center justify-center cursor-pointer" title="Rajesh Kumar — Hospital Manager">
            <span className="text-xs font-bold text-white">RK</span>
          </div>
        )}
      </div>

      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-card border border-border shadow-card flex items-center justify-center hover:bg-muted transition-colors z-50 scale-press"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  );
}