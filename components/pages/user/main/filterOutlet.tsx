import React, { useEffect, useState } from 'react';
import { X, MagnifyingGlass } from '@phosphor-icons/react';
import { Button, Checkbox, CircularProgress } from '@mui/material';
import { Outlet } from '@/store/slices/filterSlice';

interface FilterOutletProps {
  data?: Outlet[];
  totalPhotos?: number | null;
  selectedItems: Outlet[] | [];
  setSelectedItems: (item: Outlet) => void;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: () => void;
  isLoading?: boolean;
}

const FilterOutlet: React.FC<FilterOutletProps> = ({
  data,
  totalPhotos,
  isLoading,
  selectedItems,
  setSelectedItems,
  isOpen,
  onClose,
  onSubmit
}) => {
  const [isRendered, setIsRendered] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
    } else {
      setTimeout(() => setIsRendered(false), 300);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.visualViewport && window.visualViewport.height < window.innerHeight) {
        setKeyboardOpen(true);
      } else {
        setKeyboardOpen(false);
      }
    };

    window.visualViewport?.addEventListener('resize', handleResize);

    return () => {
      window.visualViewport?.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleClose = () => {
    setIsRendered(false);
    setTimeout(onClose, 300);
  };

  const handleCheckboxChange = (item: Outlet) => {
    setSelectedItems(prevSelected =>
      prevSelected.includes(item) ? prevSelected.filter(val => val.id !== item.id) : [...prevSelected, item]
    );
  };

  const resetSelection = () => setSelectedItems([]);

  const confirmSelection = () => {
    onSubmit();
    handleClose();
  };

  const filteredItems = data?.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <>
      {isOpen && (
        <div className={`backdrop-filter ${isOpen ? 'opacity-100' : 'opacity-0'}`} onClick={handleClose}>
          <div
            onClick={e => e.stopPropagation()}
            className={`filter-card ${
              isRendered ? 'translate-y-0 sm:scale-100' : 'translate-y-full sm:scale-95 sm:opacity-0'
            } ease-out duration-200 z-10 ${keyboardOpen ? 'transform -translate-y-2' : 'transform translate-y-0'}`}
            style={{ maxHeight: '50vh' }}
          >
            <div className="flex items-center justify-between">
              <label className="text-white font-semibold text-base">Outlet</label>
              <button onClick={handleClose} className="text-xl text-white">
                <X />
              </button>
            </div>

            {/* Search Input with Filtering */}
            <div className={`relative my-4 bg-[#1E1E1E] rounded-lg`}>
              <MagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#B9B9B9] text-base sm:text-xl" />
              <input
                type="text"
                placeholder="Search for outlet"
                className="pl-10 p-3 w-full placeholder:text-[#B9B9B9] focus:outline-none"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)} // Update search term on input change
              />
            </div>

            {/* Scrollable Content with Checkboxes */}
            <div className="flex-1 overflow-y-auto">
              <ul className="space-y-3">
                {filteredItems!.length > 0 ? (
                  filteredItems?.map((item: Outlet, index) => (
                    <li
                      key={index}
                      className={`flex items-center p-3 border-b border-[#303030] ${
                        index === filteredItems.length - 1 && 'border-b-0'
                      } ${index === filteredItems.length - 1 && selectedItems.length && '!mb-[75px]'}`}
                    >
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <Checkbox
                          sx={{
                            '& .MuiSvgIcon-root': {
                              fontSize: '1.2rem'
                            },
                            padding: '0'
                          }}
                          checked={selectedItems.includes(item)}
                          onChange={() => handleCheckboxChange(item)}
                        />
                        <span className="text-white text-sm font-semibold">{item.name}</span>
                      </label>
                    </li>
                  ))
                ) : (
                  <p className={`text-white text-center py-4 mt-10 ${selectedItems.length && 'mb-36'}`}>
                    No outlet found
                  </p>
                )}
              </ul>
            </div>

            {selectedItems.length > 0 && !keyboardOpen && (
              <div className="btn-filter-wrapper">
                <Button variant="outlined" className="btn" onClick={resetSelection}>
                  Reset
                </Button>
                <Button
                  variant="contained"
                  className="btn text-nowrap"
                  disabled={isLoading || !totalPhotos}
                  onClick={confirmSelection}
                >
                  {isLoading ? <CircularProgress size={20} /> : `Show ${totalPhotos} photos`}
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
