'use client';

import { MapPin, Users, TrendingUp } from 'lucide-react';
import { RealEstateListing } from '@/lib/types';
import { formatCurrency, formatPercentage, getPropertyTypeColor } from '@/lib/utils';

interface ListingCardProps {
  listing: RealEstateListing;
  onInvest?: () => void;
}

export function ListingCard({ listing, onInvest }: ListingCardProps) {
  const availabilityPercentage = (listing.availableTokens / listing.totalTokens) * 100;

  return (
    <div className="glass-card overflow-hidden hover:bg-opacity-15 transition-all duration-200">
      {/* Property Image */}
      <div className="h-48 bg-navy-light relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-bright to-blue-glow opacity-30" />
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getPropertyTypeColor(listing.propertyType)}`}>
            {listing.propertyType}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <div className="flex items-center gap-1 bg-black bg-opacity-50 px-2 py-1 rounded-full">
            <TrendingUp size={12} className="text-green-400" />
            <span className="text-green-400 text-xs font-medium">
              {formatPercentage(listing.expectedYield)}
            </span>
          </div>
        </div>
      </div>

      {/* Property Details */}
      <div className="p-4 space-y-4">
        <div>
          <h3 className="text-white font-semibold text-lg mb-1">{listing.propertyName}</h3>
          <div className="flex items-center gap-1 text-gray-400 text-sm">
            <MapPin size={14} />
            <span>{listing.location}</span>
          </div>
        </div>

        <p className="text-gray-300 text-sm line-clamp-2">{listing.description}</p>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-gray-400 text-xs">Token Price</p>
            <p className="text-white font-semibold">{formatCurrency(listing.tokenPrice)}</p>
          </div>
          <div>
            <p className="text-gray-400 text-xs">Min Investment</p>
            <p className="text-white font-semibold">{formatCurrency(listing.minimumInvestment)}</p>
          </div>
        </div>

        {/* Availability */}
        <div>
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-gray-400">Availability</span>
            <span className="text-white">{listing.availableTokens.toLocaleString()} / {listing.totalTokens.toLocaleString()}</span>
          </div>
          <div className="w-full bg-navy-light rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-bright to-blue-glow h-2 rounded-full transition-all duration-300"
              style={{ width: `${availabilityPercentage}%` }}
            />
          </div>
        </div>

        {/* Action Button */}
        <button 
          onClick={onInvest}
          className="btn-primary w-full"
        >
          Invest Now
        </button>
      </div>
    </div>
  );
}
