// import modules
import React from 'react';

// import components
import PaymentContent from '@/components/pages/payment/content';

// import services
import { cartService } from '@/libs/services';
import { redirect } from 'next/navigation';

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
    if (res.data?.cart?.payment_pending_url) {
      redirect(
        `/user/payment/status/${res.data?.cart.session_id}?payment_status=waiting&type=direct_checkout&id=${props.searchParams.id}`
      );
    }
  } else {
    type = 'cart';
    const res = await fetchCurrentCart();
    currentCart = res.data?.cart;
    if (res.data?.cart?.payment_pending_url) {
      redirect(
        `/user/payment/status/${res.data?.cart.session_id}?payment_status=waiting&type=cart&id=${props.searchParams.id}`
      );
    }
  }

  return <PaymentContent cart={currentCart} type={type} id={props.searchParams.id} />;
};

export default PaymentPage;
