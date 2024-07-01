'use client';
// import modules

import React from 'react';
import Image from 'next/image';
import { Box, Button, Stack } from '@mui/material';
import { useRouter, useSearchParams } from 'next/navigation';

interface PaymentSuccessPageProps {
  param: {
    session_id: string;
    payment_status: 'success' | 'failed' | 'waiting' | '';
  };
}

const PaymentSuccessComponent: React.FC<PaymentSuccessPageProps> = props => {
  const router = useRouter();

  console.log(props.param.session_id);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      router.push(`/user/orderplaced?session_id=${props.param.session_id}`);
    }, 3000); // 3 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <Stack position={'relative'} className="conditinalContent" justifyContent="center" alignItems="center">
      <Box className="paymentStatusOverlay success"></Box>
      <Box position={'absolute'} top={100}>
        <h2>Payment Success</h2>
      </Box>
      <Image
        src={'/assets/gif/payment-success.gif'}
        alt="Payment Success"
        height={500 / 2}
        width={500 / 2}
        unoptimized
      />
      <Box maxWidth={550} mb={-5}>
        <h4>We’ve Received Your Payment</h4>
        <p>Thank you for your order. You will be redirected to the download page shortly.</p>
        <Button
          color="primary"
          sx={{ mt: 5, mb: 1, maxWidth: 250 }}
          variant="contained"
          className="btn btnPrimary"
          onClick={() => {}}
        >
          Go to Download Page
        </Button>
      </Box>
    </Stack>
  );
};

export default PaymentSuccessComponent;
