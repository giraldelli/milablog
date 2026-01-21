import React, { useState } from 'react';

interface LogoProps {
  className?: string;
  // Included for API compatibility with existing usage in Navigation/Footer
  color?: string;
  showText?: boolean;
  stacked?: boolean;
  src?: string;
}

const Logo: React.FC<LogoProps> = ({ 
  className = "h-16",
  src,
}) => {
  const [loaded, setLoaded] = useState(false);
  // Default logo image URL
  const defaultLogoUrl = "https://i.imgur.com/EA4TjpW.png";
  const logoUrl = src || defaultLogoUrl;

  return (
    <div className={`flex items-center justify-center overflow-hidden transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}>
      <img 
        src={logoUrl} 
        alt="Camila Maria Psicologia" 
        className="h-full w-auto object-contain"
        onLoad={() => setLoaded(true)}
        style={{ backgroundColor: 'transparent' }}
      />
    </div>
  );
};

export default Logo;