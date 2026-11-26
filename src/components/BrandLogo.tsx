import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

interface BrandLogoProps {
  className?: string;
  imageClassName?: string;
  textClassName?: string;
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  imageClassName = 'w-11 h-11 sm:w-12 sm:h-12',
  textClassName = '',
  showTagline = true,
}) => {
  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 ${className}`}>
      {/* Logo Image Container with Comic Shadow & Border */}
      <div className={`rounded-xl bg-black border-2 border-black shadow-[2px_2px_0px_#000000] overflow-hidden flex items-center justify-center p-0.5 group-hover:scale-105 transition-transform flex-shrink-0 ${imageClassName}`}>
        <img 
          src={SITE_CONFIG.brand.logo} 
          alt={SITE_CONFIG.brand.name} 
          className="w-full h-full object-cover rounded-lg"
          loading="eager"
        />
      </div>

      {/* Brand Text */}
      <div className={`flex flex-col select-none ${textClassName}`}>
        <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-gray-950 uppercase italic font-heading leading-tight drop-shadow-sm">
          ROF <span className="text-blue-600">NUTRITION</span>
        </span>
        {showTagline && (
          <span className="text-[9px] sm:text-[10px] tracking-widest text-blue-700 font-extrabold uppercase -mt-0.5">
            ATHLETE GRADE
          </span>
        )}
      </div>
    </div>
  );
};
