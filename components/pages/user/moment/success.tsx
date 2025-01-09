'use client';
// import modules

import React from 'react';
import Image from 'next/image';
import { Box, Button, Link, Stack } from '@mui/material';
import { useRouter } from 'next/navigation';
import { IResponseDirectChat } from '@/libs/interfaces/common';

interface PaymentSuccessPageProps {
  directChat?: IResponseDirectChat;
}

const ReportSuccessComponent: React.FC<PaymentSuccessPageProps> = props => {
  const { directChat } = props;
  const router = useRouter();

  return (
    <Stack position={'relative'} className="conditinalContent" justifyContent="center" alignItems="center">
      <Box className="paymentStatusOverlay success"></Box>
      <Box position={'absolute'} top={100}>
        <h2>Report Success</h2>
      </Box>
      <Image
        src={'/assets/gif/general-positive.gif'}
        alt="Payment Success"
        height={500 / 2}
        width={500 / 2}
        unoptimized
      />
      <Box maxWidth={550} mb={-5}>
        <h4>Report Submitted</h4>
        <p>Thank you for reporting the issue. We have received your report and will review it promptly</p>
        <Button
          color="primary"
          sx={{ mt: 5, mb: 1, maxWidth: 250 }}
          variant="contained"
          className="btn btnPrimary"
          onClick={() => {
            router.push(`/user/`);
          }}
        >
          Back to home
        </Button>
        <p className="label">
          Need some help?{' '}
          <Link
            color="primary"
            onClick={() => {
              if (directChat) window.open(directChat.direct_chat_link, '_blank');
            }}
          >
            Contact Us
          </Link>
        </p>
      </Box>
    </Stack>
  );
};

export default ReportSuccessComponent;
