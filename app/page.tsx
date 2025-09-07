'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Dashboard } from '@/components/Dashboard';
import { Listings } from '@/components/Listings';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';
import { useMiniKit } from '@coinbase/onchainkit/minikit';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { setFrameReady } = useMiniKit();

  useEffect(() => {
    setFrameReady();
  }, [setFrameReady]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'create':
        return <Listings />;
      case 'settings':
        return (
          <div className="glass-card p-8 text-center">
            <h2 className="text-2xl font-semibold text-white mb-4">Settings</h2>
            <p className="text-gray-400 mb-6">Configure your preferences and account settings</p>
            <Wallet>
              <ConnectWallet>
                <Avatar className="h-6 w-6" />
                <Name />
              </ConnectWallet>
            </Wallet>
          </div>
        );
      case 'remix':
        return (
          <div className="glass-card p-8 text-center">
            <h2 className="text-2xl font-semibold text-white mb-4">Remix Opportunities</h2>
            <p className="text-gray-400">Advanced portfolio optimization coming soon...</p>
          </div>
        );
      case 'verify':
        return (
          <div className="glass-card p-8 text-center">
            <h2 className="text-2xl font-semibold text-white mb-4">Beneficial Ownership Scanner</h2>
            <p className="text-gray-400">Verify ownership structures and analyze token distributions</p>
          </div>
        );
      case 'track':
        return (
          <div className="glass-card p-8 text-center">
            <h2 className="text-2xl font-semibold text-white mb-4">Performance Tracking</h2>
            <p className="text-gray-400">Advanced analytics and performance metrics</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-navy-dark">
      <div className="flex">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        
        <main className="flex-1 lg:ml-0">
          <div className="p-6 lg:p-8 pt-16 lg:pt-8">
            {renderContent()}
          </div>
        </main>
      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-bright opacity-5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-glow opacity-5 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
      </div>
    </div>
  );
}
