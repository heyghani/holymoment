'use client';
import React from 'react';
import Image from 'next/image';
import { Box, Container, Link, Stack } from '@mui/material';

const FaceDeniedComponent = () => {
  return (
    <Container className="bgFace2" maxWidth={false} sx={{ p: '0 !important' }}>
      <Box className="statusOverlay notDetected"></Box>
      <Container maxWidth="lg">
        <Stack spacing={2} className="stack">
          <Box className="top overlay"></Box>
          <Box className="center" sx={{ textAlign: 'justify' }}>
            <Image src={'/assets/CameraDenied.png'} width={268} height={220} alt="center" priority={true} />
            <Stack>
              <h2>COULDN’T ACCESS YOUR CAMERA</h2>
              <p>
                We&apos;re sorry, but we couldn&apos;t access your camera. To proceed, please grant permission for us to
                access your camera. Your photos remain private and only used for scanning purposes within our platform{' '}
                <Link color="primary">Learn more</Link>
              </p>
            </Stack>
          </Box>
          <Box className="bottom"></Box>
        </Stack>
      </Container>
    </Container>
  );
};

export default FaceDeniedComponent;
