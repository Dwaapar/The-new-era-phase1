import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useAppStore } from '../lib/store';
import {
  Bot,
  Briefcase,
  DollarSign,
  GitBranch,
  Settings,
  ShoppingBag,
  TreePine,
  Zap,
  X
} from 'lucide-react';
import { Button } from './ui/Button';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: Zap },
  { name: 'Automation Services', href: '/automation', icon: Settings },
  { name: 'Workflow Store', href: '/workflows', icon: GitBranch },
  { name: 'Digital Marketplace', href: '/marketplace', icon: ShoppingBag },
  { name: 'AI Agents', href: '/agents', icon: Bot },
  { name: 'Affiliate Hub', href: '/affiliate', icon: DollarSign },
  { name: 'Decision Guides', href: '/guides', icon: TreePine },
  { name: 'Productivity Tools', href: '/tools', icon: Briefcase },
];

export function Sidebar() {
  const location = useLocation();
  const { sidebarOpen, setSidebarOpen } = useAppStore();

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform lg:translate-x-0 lg:static lg:inset-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-teal-600 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-gray-900">FindaWise</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    'flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  )}
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon className={cn(
                    'h-5 w-5',
                    isActive ? 'text-blue-700' : 'text-gray-400'
                  )} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200">
            <div className="text-xs text-gray-500 text-center">
              v0.1 MVP • Built with ❤️
            </div>
          </div>
        </div>
      </div>
    </>
  );
}