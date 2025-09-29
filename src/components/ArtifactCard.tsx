import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Artifact } from '@/data/artifacts';
import { Calendar, MapPin, Ruler, Palette } from 'lucide-react';

interface ArtifactCardProps {
  artifact: Artifact;
  index: number;
}

export const ArtifactCard: React.FC<ArtifactCardProps> = ({ artifact, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div 
      className="relative flex-shrink-0 w-80 mx-4 animate-slide-in"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Timeline dot */}
      <div className="absolute -top-16 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-6 bg-gradient-saffron rounded-full shadow-glow animate-artifact-glow"></div>
      </div>

      {/* Period label */}
      <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
        <span className="text-sm font-medium text-heritage-royal bg-background/80 px-2 py-1 rounded-full">
          {artifact.year}
        </span>
      </div>

      <Card 
        className={`heritage-card cursor-pointer transition-all duration-300 hover:shadow-elevated overflow-hidden ${
          isExpanded ? 'transform scale-105' : 'artifact-hover'
        }`}
        onClick={handleToggle}
      >
        <CardContent className="p-0">
          {/* Image container */}
          <div className="relative h-64 overflow-hidden">
            <img
              src={artifact.image}
              alt={artifact.title}
              className={`w-full h-full object-cover transition-all duration-500 ${
                imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
              } ${isExpanded ? 'scale-110' : 'hover:scale-105'}`}
              onLoad={() => setImageLoaded(true)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            
            {/* Title overlay */}
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-white font-bold text-lg leading-tight mb-1">
                {artifact.title}
              </h3>
              <p className="text-white/90 text-sm font-medium">
                {artifact.period}
              </p>
            </div>

            {/* Expansion indicator */}
            <div className="absolute top-4 right-4">
              <div className={`w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-transform duration-300 ${
                isExpanded ? 'rotate-180' : ''
              }`}>
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Expandable content */}
          <div className={`transition-all duration-500 ease-in-out overflow-hidden ${
            isExpanded ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
          }`}>
            <div className="p-6 space-y-4">
              {/* Quick facts */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{artifact.year}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span className="truncate">{artifact.location.split(',')[0]}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Palette className="w-4 h-4" />
                  <span className="truncate">{artifact.material}</span>
                </div>
                {artifact.dimensions && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Ruler className="w-4 h-4" />
                    <span className="truncate">{artifact.dimensions}</span>
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-heritage-royal mb-2">Description</h4>
                  <p className="text-foreground leading-relaxed">{artifact.description}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-heritage-royal mb-2">Historical Context</h4>
                  <p className="text-foreground leading-relaxed">{artifact.historicalContext}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-heritage-royal mb-2">Cultural Significance</h4>
                  <p className="text-foreground leading-relaxed">{artifact.significance}</p>
                </div>
              </div>

              {/* Location info */}
              <div className="pt-3 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium">Current Location:</span> {artifact.location}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};