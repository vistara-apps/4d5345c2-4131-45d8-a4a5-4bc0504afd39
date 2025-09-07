'use client';

import { useState } from 'react';
import { Search, Filter, SortDesc } from 'lucide-react';
import { ListingCard } from './ListingCard';
import { mockListings } from '@/lib/mock-data';
import { RealEstateListing } from '@/lib/types';

export function Listings() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'price' | 'yield' | 'availability'>('yield');
  const [filterType, setFilterType] = useState<string>('all');

  const filteredListings = mockListings
    .filter(listing => {
      const matchesSearch = listing.propertyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           listing.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'all' || listing.propertyType === filterType;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.tokenPrice - b.tokenPrice;
        case 'yield':
          return b.expectedYield - a.expectedYield;
        case 'availability':
          return b.availableTokens - a.availableTokens;
        default:
          return 0;
      }
    });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-white mb-2">Real Estate Listings</h1>
        <p className="text-gray-400">Discover tokenized real estate investment opportunities</p>
      </div>

      {/* Search and Filters */}
      <div className="glass-card p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search properties or locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-navy-light border border-blue-bright border-opacity-20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-bright focus:border-opacity-50"
            />
          </div>

          {/* Filter by Type */}
          <div className="flex items-center gap-2">
            <Filter size={20} className="text-gray-400" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-navy-light border border-blue-bright border-opacity-20 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-bright focus:border-opacity-50"
            >
              <option value="all">All Types</option>
              <option value="residential">Residential</option>
              <option value="commercial">Commercial</option>
              <option value="industrial">Industrial</option>
              <option value="mixed">Mixed Use</option>
            </select>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <SortDesc size={20} className="text-gray-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'price' | 'yield' | 'availability')}
              className="bg-navy-light border border-blue-bright border-opacity-20 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-bright focus:border-opacity-50"
            >
              <option value="yield">Highest Yield</option>
              <option value="price">Lowest Price</option>
              <option value="availability">Most Available</option>
            </select>
          </div>
        </div>
      </div>

      {/* Listings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredListings.map((listing) => (
          <ListingCard
            key={listing.listingId}
            listing={listing}
            onInvest={() => console.log('Invest in:', listing.propertyName)}
          />
        ))}
      </div>

      {/* Empty State */}
      {filteredListings.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-navy-light flex items-center justify-center">
            <Search size={24} className="text-gray-400" />
          </div>
          <h3 className="text-white font-medium mb-2">No listings found</h3>
          <p className="text-gray-400">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
}
