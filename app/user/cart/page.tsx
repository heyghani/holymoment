// import modules
import React from 'react';
import { Box } from '@mui/material';

// import components
import CartContent from '@/components/pages/user/cart/content';

// import services
import { cartService } from '@/libs/services';

const fetchCurrentCart = async (promo_code: string = '') => {
  const res = await cartService.getCurrentCart({ promo_code });
  return res;
};

interface CartPageProps {}

const CartPage: React.FC<CartPageProps> = async props => {
  const currentCart = await fetchCurrentCart();

  return (
    <Box className="withPadding stickyParent">
      <CartContent cart={currentCart.data?.cart} />
    </Box>
  );
};

export default CartPage;
