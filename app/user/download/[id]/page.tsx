// import modules
import React from 'react';
import { Box } from '@mui/material';

// import components

// import services
import { cartService } from '@/libs/services';
import DownloadHistoryContent from '@/components/pages/user/download/history';

const fetchCurrentCart = async (promo_code: string = '') => {
  const res = await cartService.getCurrentCart({ promo_code });
  return res;
};

interface DownloadHistoryPageProps {}

const DownloadHistoryPage: React.FC<DownloadHistoryPageProps> = async props => {
  const currentCart = await fetchCurrentCart();

  return (
    <Box className="withPadding">
      <DownloadHistoryContent cart={currentCart.data?.cart} />
    </Box>
  );
};

export default DownloadHistoryPage;
