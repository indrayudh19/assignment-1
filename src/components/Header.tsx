import React from 'react';
import { Crown, Book, Star } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-gradient-subtle border-b border-heritage-saffron/20 shadow-elevated">
      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-saffron rounded-full flex items-center justify-center shadow-glow">
              <Crown className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-heritage-royal">Indian Art Heritage</h1>
              <p className="text-sm text-muted-foreground">Interactive Timeline Explorer</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2 text-heritage-royal">
              <Book className="w-5 h-5" />
              <span className="font-medium">12 Artifacts</span>
            </div>
            <div className="flex items-center gap-2 text-heritage-royal">
              <Star className="w-5 h-5" />
              <span className="font-medium">5000+ Years</span>
            </div>
          </div>
        </div>

        {/* Educational note */}
        <div className="mt-6 p-4 bg-heritage-saffron/10 border border-heritage-saffron/20 rounded-lg">
          <p className="text-sm text-heritage-royal font-medium">
            🏛️ Educational Timeline: This interactive collection showcases authentic Indian artifacts spanning over 5000 years, 
            from the Indus Valley Civilization to the Colonial period. Each piece represents a significant milestone in India's rich artistic heritage.
          </p>
        </div>
      </div>
    </header>
  );
};