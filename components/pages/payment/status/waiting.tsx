'use client';
// import modules
import Image from 'next/image';
import { Box, Button, Link, Stack } from '@mui/material';

// import interface
import { IPayment } from '@/app/user/payment/status/page';

interface PaymentWaitingComponentPageProps {
  payment: IPayment;
}

const PaymentWaitingComponent: React.FC<PaymentWaitingComponentPageProps> = props => {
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
          We are waiting for your payment on Xendit. Please proceed before<br></br>10 Jan 2023, 13:45
        </p>
        <Button
          color="primary"
          sx={{ mt: 5, mb: 1, maxWidth: 250 }}
          variant="contained"
          className="btn btnPrimary"
          onClick={() => (window.location.href = props.payment.checkout_url)}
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
