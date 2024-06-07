// import modules
import React from 'react';
import { Box } from '@mui/material';

// import components
import PaymentContent from '@/components/pages/payment/content';

// import services
import { cartService } from '@/libs/services';

const fetchCurrentCart = async (promo_code: string = '') => {
  const res = await cartService.getCurrentCart({ promo_code });
  return res;
};

interface PaymentPageProps {}

const PaymentPage: React.FC<PaymentPageProps> = async props => {
  const currentCart = await fetchCurrentCart();

  return <PaymentContent cart={currentCart.data?.cart} />;
};

export default PaymentPage;
