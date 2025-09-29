import React from 'react';
import { ExternalLink, Github, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-subtle border-t border-heritage-saffron/20 mt-16">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center space-y-6">
          {/* Academic attribution */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-heritage-royal">Academic Project</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Created for 21CSC301T - Indian Art Form course at SRM Institute of Science and Technology. 
              This interactive timeline serves as an educational tool to explore India's magnificent artistic heritage.
            </p>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 py-8 border-y border-heritage-saffron/20">
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-saffron rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-white font-bold text-sm">12</span>
              </div>
              <h4 className="font-medium text-heritage-royal">Authentic Artifacts</h4>
              <p className="text-sm text-muted-foreground">From Indus Valley to Colonial period</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-royal rounded-full flex items-center justify-center mx-auto mb-3">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-medium text-heritage-royal">Interactive Experience</h4>
              <p className="text-sm text-muted-foreground">Click to explore detailed histories</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-heritage-saffron to-heritage-gold rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-white font-bold text-xs">5K+</span>
              </div>
              <h4 className="font-medium text-heritage-royal">Years Covered</h4>
              <p className="text-sm text-muted-foreground">Spanning ancient to modern periods</p>
            </div>
          </div>

          {/* Sources and credits */}
          <div className="space-y-4">
            <h4 className="font-medium text-heritage-royal">Educational Sources</h4>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
              <span>Archaeological Survey of India</span>
              <span>•</span>
              <span>National Museum, New Delhi</span>
              <span>•</span>
              <span>UNESCO World Heritage Sites</span>
              <span>•</span>
              <span>Various State Museums</span>
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-6 border-t border-heritage-saffron/20">
            <p className="text-sm text-muted-foreground">
              &copy; 2024 Indian Art Heritage Timeline. Created for educational purposes. 
              All artifact information sourced from authenticated historical records.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};