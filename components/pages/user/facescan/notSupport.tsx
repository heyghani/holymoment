'use client';
import React from 'react';
import Image from 'next/image';
import { Box, Container, Link, Stack } from '@mui/material';

const NotSupportComponent = () => {
  return (
    <Container className="bgFace2" maxWidth={false} sx={{ p: '0 !important' }}>
      <Box className="statusOverlay notDetected"></Box>
      <Stack
        className="conditinalContent"
        height={'100vh'}
        textAlign={'center'}
        justifyContent="center"
        alignItems="center"
      >
        <Image src={'/assets/DeviceNotSupport.png'} width={383} height={275} alt="center" priority={true} />
        <Box maxWidth={550} mt={0} mx={3}>
          <h3 style={{ marginBottom: 20, textTransform: 'none' }}>Device not Supported</h3>
          <p>
            We&apos;re sorry, but it looks like your current device or browser isn&apos;t compatible with Holymoment.
          </p>
        </Box>
      </Stack>
    </Container>
  );
};

export default NotSupportComponent;
