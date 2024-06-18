// import modules
import React from 'react';
import { Box } from '@mui/material';

// import components
import ReviewContent from '@/components/pages/user/review/content';

// import services
import { cartService } from '@/libs/services';

const fetchCurrentCart = async (promo_code: string = '') => {
  const res = await cartService.getCurrentCart({ promo_code });
  return res;
};

interface ReviewPageProps {}

const ReviewPage: React.FC<ReviewPageProps> = async props => {
  const currentCart = await fetchCurrentCart();

  return (
    <Box className="withPadding stickyParent">
      <ReviewContent cart={currentCart.data?.cart} />
    </Box>
  );
};

export default ReviewPage;
