'use client';
// import modules
import Image from 'next/image';
import { Box, Button, Link, Stack } from '@mui/material';

const PaymentSuccessComponent = () => {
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
