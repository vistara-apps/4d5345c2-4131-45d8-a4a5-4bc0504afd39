'use client';

import { useState } from 'react';
import { Home, Plus, Settings2, Shuffle, Shield, TrendingUp, Menu, X } from 'lucide-react';
import { NAVIGATION_ITEMS } from '@/lib/constants';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const iconMap = {
  Home,
  Plus,
  Settings2,
  Shuffle,
  Shield,
  TrendingUp,
};

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-navy-medium text-white"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-40
        w-64 bg-navy-medium border-r border-blue-bright border-opacity-20
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-blue-bright border-opacity-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-bright to-blue-glow flex items-center justify-center">
                <span className="text-white font-bold text-lg">TRN</span>
              </div>
              <div>
                <h1 className="text-white font-semibold">Token Remix</h1>
                <p className="text-gray-400 text-sm">Navigator</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {NAVIGATION_ITEMS.map((item) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap];
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabChange(item.id);
                    setIsOpen(false);
                  }}
                  className={`
                    nav-item w-full text-left
                    ${activeTab === item.id ? 'active' : ''}
                  `}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User section */}
          <div className="p-4 border-t border-blue-bright border-opacity-20">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-navy-light">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-white text-sm font-medium">U</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">User</p>
                <p className="text-gray-400 text-xs truncate">0x1234...5678</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
