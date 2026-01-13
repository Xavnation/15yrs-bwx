import React from 'react';
import { PartyDetails } from '../types';

interface HeroProps {
  details: PartyDetails;
}

const Hero: React.FC<HeroProps> = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-black text-white">
      
      {/* Background Image */}
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <img 
          src="https://cpftfmgnbtmtkrzdnagm.supabase.co/storage/v1/object/public/15%20ANOS%20VIDEO/index_mobile_final_ok.png" 
          alt="Background Party" 
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default Hero;