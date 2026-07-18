/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';

// @ts-ignore
import defaultTitleImage from '../../images/IMG_20260718_141758.png.jpeg';
// @ts-ignore
import defaultLogoImage from '../../images/images (2).png';

interface AxisLogoProps {
  className?: string;
  variant?: 'color' | 'white';
  showText?: boolean;
}

export function AxisLogoIcon({ className = "w-8 h-8", color }: { className?: string; color?: string }) {
  const fillColor = color || "currentColor";
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={className} 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      id="axis-logo-icon-svg"
    >
      {/* 
        Official Kotak Bank Signature Logo:
        - Mathematically precise slanting geometry matching the corporate brand identity.
        - Slanted parallel channel with uniform gap of 19 units.
      */}
      {/* Main left slanting pillar of the 'A' */}
      <path 
        d="M 0,100 L 50,0 L 65.5,31 L 31,100 Z" 
        fill={fillColor} 
      />
      {/* Right slanting tapered bar of the 'A' */}
      <path 
        d="M 50,100 L 69,62 L 81,62 L 100,100 Z" 
        fill={fillColor} 
      />
    </svg>
  );
}

export default function AxisLogo({ className = "h-8", variant = 'color', showText = true }: AxisLogoProps) {
  const textColor = variant === 'color' ? 'text-[#ED1C24]' : 'text-white';
  const logoColor = variant === 'color' ? '#ED1C24' : '#FFFFFF';

  const [customLogo, setCustomLogo] = useState<string | null>(defaultLogoImage);
  const [customTitle, setCustomTitle] = useState<string | null>(defaultTitleImage);

  useEffect(() => {
    const handleStorageChange = () => {
      try {
        setCustomLogo(defaultLogoImage);
        setCustomTitle(defaultTitleImage);
      } catch (e) {
        console.error(e);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('custom-logo-updated', handleStorageChange);
    window.addEventListener('custom-title-updated', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('custom-logo-updated', handleStorageChange);
      window.removeEventListener('custom-title-updated', handleStorageChange);
    };
  }, []);

  return (
    <div 
      className={`flex items-center gap-3 select-none ${className}`} 
      id="axis-logo-wrapper"
    >
      {/* Main Logo icon/custom logo */}
      <div className="flex-shrink-0 flex items-center justify-center" id="axis-logo-icon-container">
        {customLogo ? (
          <img 
            src={customLogo} 
            alt="Kotak Bank Logo" 
            className="h-8 max-h-8 w-auto max-w-[56px] object-contain rounded-md"
            id="custom-logo-image"
            referrerPolicy="no-referrer"
          />
        ) : (
          <AxisLogoIcon className="w-8 h-8" color={logoColor} />
        )}
      </div>

      {/* Title section */}
      {showText && (
        <div className="flex items-center h-8" id="axis-title-text-slot">
          {customTitle ? (
            <img 
              src={customTitle} 
              alt="KOTAK BANK" 
              className="h-7 max-h-7 object-contain rounded"
              id="custom-title-image"
              referrerPolicy="no-referrer"
            />
          ) : (
            <span className={`font-sans font-extrabold text-lg ${textColor} tracking-widest leading-none`}>
              KOTAK BANK
            </span>
          )}
        </div>
      )}
    </div>
  );
}
