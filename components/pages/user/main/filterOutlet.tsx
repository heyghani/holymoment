import React, { useEffect, useState } from 'react';
import { X, MagnifyingGlass } from '@phosphor-icons/react';
import { Button, Checkbox } from '@mui/material';
interface FilterOutletProps {
  isOpen: boolean;
  onClose: () => void;
}

const FilterOutlet: React.FC<FilterOutletProps> = ({ isOpen, onClose }) => {
  const [isRendered, setIsRendered] = useState(false);
  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const items = [...Array(20)];

  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
    } else {
      setTimeout(() => setIsRendered(false), 300);
    }
  }, [isOpen]);

  const handleClose = () => {
    setIsRendered(false);
    setTimeout(onClose, 300);
  };

  const handleCheckboxChange = (index: number) => {
    setSelectedItems(prevSelected =>
      prevSelected.includes(index) ? prevSelected.filter(item => item !== index) : [...prevSelected, index]
    );
  };

  const resetSelection = () => setSelectedItems([]);

  const confirmSelection = () => {
    console.log('Selected items:', selectedItems);
    handleClose();
  };

  return (
    <>
      {isOpen && (
        <div className={`backdrop-filter ${isOpen ? 'opacity-100' : 'opacity-0'}`} onClick={handleClose}>
          <div
            onClick={e => e.stopPropagation()}
            className={`filter-card ${
              isRendered ? 'translate-y-0 sm:scale-100' : 'translate-y-full sm:scale-95 sm:opacity-0'
            }`}
            style={{ maxHeight: '50vh' }}
          >
            <div className="flex items-center justify-between">
              <label className="text-white font-semibold text-base">Outlet</label>
              <button onClick={handleClose} className="text-xl text-white">
                <X />
              </button>
            </div>

            <div className="relative my-4 bg-[#1E1E1E] rounded-lg">
              <MagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#B9B9B9] text-base sm:text-xl" />
              <input
                type="text"
                placeholder="Search for outlet"
                className="pl-10 p-3 w-full placeholder:text-[#B9B9B9] focus:outline-none"
              />
            </div>

            <div className="flex-1 overflow-y-auto">
              <ul className="space-y-3">
                {items.map((_, index) => (
                  <li
                    key={index}
                    className={`flex items-center p-3 border-b border-[#303030] ${index == items.length - 1 && 'border-b-0 !mb-[75px]'}`}
                  >
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <Checkbox
                        sx={{
                          '& .MuiSvgIcon-root': {
                            fontSize: '1.2rem'
                          },
                          padding: '0'
                        }}
                        checked={selectedItems.includes(index)}
                        onChange={() => handleCheckboxChange(index)}
                      />
                      <span className="text-white text-sm font-semibold">Item {index + 1}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            {selectedItems.length > 0 && (
              <div className="btn-filter-wrapper">
                <Button variant="outlined" className="btn" onClick={resetSelection}>
                  Reset
                </Button>
                <Button variant="contained" className="btn" onClick={confirmSelection}>
                  Show 10 photos
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default FilterOutlet;
