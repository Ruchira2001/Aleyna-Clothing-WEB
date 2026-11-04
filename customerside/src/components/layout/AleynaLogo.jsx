import React from 'react';

export const AleynaLogo = ({ className = '', light = false, size = 'default' }) => {
  // Size presets
  const sizeStyles = {
    hero: 'text-[54px] sm:text-[72px] md:text-[96px] lg:text-[110px] leading-none',
    header: 'text-[24px] sm:text-[28px] md:text-[32px] tracking-tight',
    footer: 'text-[32px] sm:text-[38px] tracking-tight',
    default: 'text-[28px]'
  };

  const textColor = light ? 'text-white' : 'text-black';
  const arcStrokeColor = light ? '#ffffff' : '#111111';

  return (
    <div className={`relative inline-block select-none ${className}`}>
      {size === 'hero' ? (
        <div className="relative flex items-baseline">
          {/* Custom SVG/Typography Logo matching exact Figma lettermark */}
          <span 
            className={`font-editorial font-normal ${textColor} ${sizeStyles.hero} tracking-[-0.03em]`}
            style={{ fontFamily: "'Bodoni Moda', 'Playfair Display', serif" }}
          >
            A<span className="tracking-[-0.04em]">l</span>eyna
          </span>
          {/* Signature Decorative Arc curving gracefully over 'eyna' */}
          <svg
            className="absolute -top-[18%] left-[46%] w-[48%] h-[68%] pointer-events-none"
            viewBox="0 0 160 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M 5 72 C 30 10, 115 5, 155 70"
              stroke={arcStrokeColor}
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.95"
            />
          </svg>
        </div>
      ) : (
        <div className="relative flex items-baseline">
          <span 
            className={`font-editorial font-normal ${textColor} ${sizeStyles[size] || sizeStyles.default} tracking-[-0.02em]`}
            style={{ fontFamily: "'Bodoni Moda', 'Playfair Display', serif" }}
          >
            Aleyna
          </span>
          {/* Delicate Mini Arc */}
          <svg
            className="absolute -top-[22%] left-[46%] w-[48%] h-[75%] pointer-events-none"
            viewBox="0 0 100 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M 5 45 C 20 8, 75 5, 95 44"
              stroke={arcStrokeColor}
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
          </svg>
        </div>
      )}
    </div>
  );
};

export default AleynaLogo;
