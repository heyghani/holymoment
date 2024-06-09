// import modules
import React from 'react';

// import components
import PaymentContent from '@/components/pages/payment/content';

// import services
import { cartService } from '@/libs/services';

const fetchCurrentCart = async (promo_code: string = '') => {
  const res = await cartService.getCurrentCart({ promo_code });
  return res;
};

const directCheckout = async (photoId: number) => {
  const res = await cartService.directCheckoutPhoto({ photo: photoId });
  return res;
};

interface PaymentPageProps {
  searchParams: {
    id: number;
    is_direct_checkout: boolean;
  };
}

const PaymentPage: React.FC<PaymentPageProps> = async props => {
  let currentCart;
  let type: '' | 'direct_checkout' | 'cart';
  if (props.searchParams.id && props.searchParams.is_direct_checkout) {
    const res = await directCheckout(props.searchParams.id);
    type = 'direct_checkout';
    currentCart = res.data?.direct_checkout;
  } else {
    type = 'cart';
    const res = await fetchCurrentCart();
    currentCart = res.data?.cart;
  }

  return <PaymentContent cart={currentCart} type={type} id={props.searchParams.id} />;
};

export default PaymentPage;
