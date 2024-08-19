'use client';
// import modules
import Image from 'next/image';
import { Box, Button, Link, Stack } from '@mui/material';
import React from 'react';

// import interfaces
import { IPromos, IResponseCart, IResponseDirectCheckout } from '@/libs/interfaces/common';

// import utils
import { localStorageUtils, dateUtils } from '@/utils';

// import service
import { cartService } from '@/libs/services';

import { IDirectCheckoutPhoto } from '@/libs/interfaces/cart';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';

interface PaymentWaitingComponentPageProps {
  type: 'direct_checkout' | 'cart' | '';
  id: number;
}

const PaymentWaitingComponent: React.FC<PaymentWaitingComponentPageProps> = props => {
  const dispatch = useAppDispatch();
  const [cart, setCart] = React.useState<IResponseCart | IResponseDirectCheckout>();

  React.useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const promo: IPromos | undefined = localStorageUtils.get('promo_code');
      let response;
      if (props.type == 'direct_checkout') {
        const body: IDirectCheckoutPhoto = {
          photo: props.id
        };
        if (promo) {
          body.promo_code = promo.code;
        }
        response = await cartService.directCheckoutPhoto(body);
        setCart(response.data?.direct_checkout);
      }

      if (props.type == 'cart') {
        response = await cartService.getCurrentCart({ promo_code: promo?.code || '' });
        setCart(response.data?.cart);
      }
    } catch (error: any) {
      dispatch(
        updateNotification({
          show: true,
          message: error.message || '',
          type: 'warning',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        })
      );
    }
  };

  return (
    <Stack position={'relative'} className="conditinalContent" justifyContent="center" alignItems="center">
      <Box className="paymentStatusOverlay waiting"></Box>
      <Box position={'absolute'} top={100}>
        <h2>WAITING FOR PAYMENT</h2>
      </Box>
      <Image src={'/assets/waiting.png'} alt="Payment Waiting" width={375} height={232} unoptimized />
      <Box maxWidth={550} mb={-5}>
        <h4>Please Continue Payment on Xendit</h4>
        <p>
          We are waiting for your payment on Xendit. Please proceed before<br></br>
          {cart?.expired_at && dateUtils(cart.expired_at, 'DD MMM YYYY, HH:mm')}
        </p>
        <Button
          color="primary"
          sx={{ mt: 5, mb: 1, maxWidth: 250 }}
          variant="contained"
          className="btn btnPrimary"
          onClick={() => {
            if (cart?.payment_pending_url) window.location.href = cart?.payment_pending_url;
          }}
        >
          Continue Payment
        </Button>
        <p className="label">
          Need some help? <Link color="primary">Contact Us</Link>
        </p>
      </Box>
    </Stack>
  );
};

export default PaymentWaitingComponent;
