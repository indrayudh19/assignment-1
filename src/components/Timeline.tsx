import React, { useRef, useEffect } from 'react';
import { ArtifactCard } from './ArtifactCard';
import { indianArtifacts, timelinePeriods } from '@/data/artifacts';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Timeline: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollTimeline = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      const currentScroll = scrollContainerRef.current.scrollLeft;
      const targetScroll = direction === 'left' 
        ? currentScroll - scrollAmount 
        : currentScroll + scrollAmount;
      
      scrollContainerRef.current.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      container.scrollLeft += e.deltaY;
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, []);

  return (
    <div className="relative w-full">
      {/* Timeline header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold bg-gradient-heritage bg-clip-text text-transparent mb-4">
          Interactive Timeline of Indian Art History
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Journey through millennia of Indian artistic heritage, from ancient Indus Valley artifacts to colonial period masterpieces. 
          Click on any artifact to explore its rich history and cultural significance.
        </p>
      </div>

      {/* Period indicators */}
      <div className="flex justify-center mb-8 overflow-x-auto">
        <div className="flex gap-4 px-4">
          {timelinePeriods.map((period, index) => (
            <div key={period.name} className="flex flex-col items-center min-w-max">
              <div className={`w-3 h-3 rounded-full bg-${period.color} mb-2`}></div>
              <div className="text-center">
                <div className="font-medium text-sm">{period.name}</div>
                <div className="text-xs text-muted-foreground">{period.range}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation buttons */}
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
        <Button
          variant="outline"
          size="icon"
          onClick={() => scrollTimeline('left')}
          className="bg-background/80 backdrop-blur-sm hover:bg-background border-heritage-saffron hover:border-heritage-royal"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
      </div>

      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10">
        <Button
          variant="outline"
          size="icon"
          onClick={() => scrollTimeline('right')}
          className="bg-background/80 backdrop-blur-sm hover:bg-background border-heritage-saffron hover:border-heritage-royal"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Timeline container */}
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute top-16 left-0 right-0 h-1 timeline-line rounded-full shadow-glow"></div>

        {/* Scrollable artifacts */}
        <div
          ref={scrollContainerRef}
          className="timeline-container flex overflow-x-auto scroll-smooth py-24 px-8"
          style={{ scrollbarWidth: 'thin' }}
        >
          {indianArtifacts.map((artifact, index) => (
            <ArtifactCard
              key={artifact.id}
              artifact={artifact}
              index={index}
            />
          ))}
          
          {/* End padding */}
          <div className="flex-shrink-0 w-8"></div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="text-center mt-8">
        <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
          <span>Scroll horizontally or use arrow buttons to explore</span>
          <ChevronLeft className="w-4 h-4" />
          <ChevronRight className="w-4 h-4" />
        </p>
      </div>
    </div>
  );
};