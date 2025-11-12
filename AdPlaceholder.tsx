import React from 'react';

interface AdPlaceholderProps {
  size: 'leaderboard' | 'rectangle' | 'skyscraper' | 'banner';
  className?: string;
}

const AD_SIZES = {
  leaderboard: { width: '728px', height: '90px', label: '728 x 90' },
  rectangle: { width: '300px', height: '250px', label: '300 x 250' },
  skyscraper: { width: '160px', height: '600px', label: '160 x 600' },
  banner: { width: '468px', height: '60px', label: '468 x 60' },
};

export const AdPlaceholder: React.FC<AdPlaceholderProps> = ({ size, className = '' }) => {
  const dimensions = AD_SIZES[size];
  
  return (
    <div 
      className={`bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center ${className}`}
      style={{ maxWidth: dimensions.width, height: dimensions.height }}
    >
      <div className="text-center text-gray-400">
        <p className="text-sm font-semibold">Advertisement</p>
        <p className="text-xs">{dimensions.label}</p>
      </div>
    </div>
  );
};
