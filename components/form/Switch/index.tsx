import React from 'react';
import { ListDashes, GridFour } from '@phosphor-icons/react';

interface SwitchProps {
  onChange: (newValue: number) => void;
  value: number;
}

const SwitchWithIcons: React.FC<SwitchProps> = ({ onChange, value }) => {
  const newValue = value ? 0 : 1;

  return (
    <button
      onClick={() => onChange(newValue)}
      className="flex items-center justify-evenly p-1 bg-[#4B4B4B] rounded-full w-20 h-10 sm:w-24 sm:h-14 transition-colors duration-300"
    >
      {/* List Icon */}
      <div className="relative flex items-center justify-center">
        <ListDashes
          className={`w-4 h-4 sm:w-5 sm:h-5 transition-opacity duration-300 ${value ? 'opacity-50 text-[#c0bcbc]' : 'opacity-100 text-black z-10'}`}
        />
        <div
          className={`absolute w-9 h-9 sm:w-11 sm:h-11 bg-[#F5F5F5] rounded-full transition-all duration-300 ease-in-out ${
            value ? 'opacity-0 scale-75' : 'opacity-100 scale-100'
          }`}
        />
      </div>

      {/* Grid Icon */}
      <div className="relative flex items-center justify-center">
        <GridFour
          className={`w-4 h-4 sm:w-5 sm:h-5 transition-opacity duration-300 ${!value ? 'opacity-50 text-[#c0bcbc]' : 'opacity-100 text-black z-10'}`}
        />
        <div
          className={`absolute w-9 h-9 sm:w-11 sm:h-11 bg-[#F5F5F5] rounded-full transition-all duration-300 ease-in-out ${
            !value ? 'opacity-0 scale-75' : 'opacity-100 scale-100'
          }`}
        />
      </div>
    </button>
  );
};

export default SwitchWithIcons;
