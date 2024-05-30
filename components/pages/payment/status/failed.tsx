'use client';
// import modules
import Image from 'next/image';
import { Box, Button, Link, Stack } from '@mui/material';

const PaymentFailedComponent = () => {
  return (
    <Stack position={'relative'} className="conditinalContent" justifyContent="center" alignItems="center">
      <Box className="paymentStatusOverlay failed"></Box>
      <Box position={'absolute'} top={100}>
        <h2>Payment Failed</h2>
      </Box>
      <Image src={'/assets/gif/payment-failed.gif'} alt="payment failed" height={500 / 2} width={500 / 2} unoptimized />
      <Box maxWidth={550} mb={-5}>
        <h4>We Can’t Proceed your Payment</h4>
        <p>
          Your payment for has failed. Please retry your payment again before <br></br>10 Jan 2023, 13:45
        </p>
        <Button
          color="primary"
          sx={{ mt: 5, mb: 1, maxWidth: 250 }}
          variant="contained"
          className="btn btnPrimary"
          onClick={() => {}}
        >
          Retry Payment
        </Button>
        <p className="label">
          Need some help? <Link color="primary">Contact Us</Link>
        </p>
      </Box>
    </Stack>
  );
};

export default PaymentFailedComponent;
